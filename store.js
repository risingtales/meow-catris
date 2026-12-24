const storeWords={
 pt:['Vendas em breve. Veja as cenas do jogo acima.','Chave de acesso do e-mail','Entrar','Verificando pagamento…','Acesso ainda não confirmado. Confira o e-mail e tente novamente.','A compra registra nome, e-mail e telefone para administrar o pedido e enviar sua chave. O pagamento é processado pela Stripe.'],
 en:['Sales open soon. Watch the gameplay above.','Access key from your email','Sign in','Checking payment…','Access not confirmed yet. Check your email and try again.','We store your name, email and phone to manage your purchase and send your key. Stripe processes payments.'],
 es:['Próximamente. Mira el juego arriba.','Clave recibida por correo','Entrar','Verificando pago…','Revisa tu correo e inténtalo otra vez.','Guardamos nombre, correo y teléfono para gestionar la compra y enviar la clave. Pago mediante Stripe.'],
 fr:['Bientôt disponible. Regarde les vidéos ci-dessus.','Clé reçue par e-mail','Connexion','Vérification…','Vérifie ton e-mail et réessaie.','Nom, e-mail et téléphone sont enregistrés pour gérer la commande et envoyer la clé. Paiement par Stripe.'],
 de:['Bald erhältlich. Sieh dir oben das Spiel an.','Zugangscode aus der E-Mail','Anmelden','Prüfung läuft…','E-Mail prüfen und erneut versuchen.','Wir speichern Name, E-Mail und Telefon für Bestellung und Schlüsselversand. Zahlung über Stripe.'],
 it:['In arrivo. Guarda le scene qui sopra.','Codice ricevuto via email','Accedi','Verifica…','Controlla la posta e riprova.','Salviamo nome, email e telefono per gestire l’ordine e inviare la chiave. Pagamento con Stripe.'],
 ru:['Скоро в продаже. Посмотри видео выше.','Ключ из письма','Войти','Проверка…','Проверь почту и повтори попытку.','Имя, почта и телефон сохраняются для обработки покупки и отправки ключа. Оплата через Stripe.'],
 ja:['近日発売。上のプレイ映像をご覧ください。','メールのアクセスキー','ログイン','確認中…','メールを確認して再度お試しください。','ご注文の管理とキーの送信のため、氏名、メール、電話番号を保存します。決済はStripeです。'],
 ko:['출시 예정입니다. 위 영상을 확인해 보세요.','이메일로 받은 키','로그인','확인 중…','메일을 확인하고 다시 시도하세요.','주문 관리 및 키 전송을 위해 이름, 이메일, 전화번호를 저장합니다. 결제는 Stripe에서 처리합니다.'],
 zh:['即将发售。请观看上方演示。','邮件中的访问密钥','登录','正在确认…','请检查邮件并重试。','我们保存姓名、电子邮件和电话号码，以管理订单并发送密钥。由 Stripe 处理付款。'],
 tr:['Yakında satışta. Yukarıdaki videoları izle.','E-postadaki anahtar','Giriş','Kontrol ediliyor…','E-postanı kontrol edip tekrar dene.','Sipariş ve anahtar teslimi için ad, e-posta ve telefonu saklarız. Ödemeyi Stripe işler.'],
 id:['Segera hadir. Tonton video di atas.','Kunci dari email','Masuk','Memeriksa…','Periksa email dan coba lagi.','Nama, email dan telepon disimpan untuk mengelola pesanan dan mengirim kunci. Pembayaran melalui Stripe.']
};
const words=()=>storeWords[picker.value];
function shopLang(){
 const [status,key,label,,,notice]=words();
 $('#status').textContent=status;$('#accessKey').placeholder=key;$('#accessKey').setAttribute('aria-label',key);$('#unlock').textContent=label;$('#disclosure').textContent=notice
}
shopLang();picker.addEventListener('change',shopLang);
fetch('/api/shop').then(r=>r.json()).then(({card,pix})=>{
 if(card){$('#status').hidden=true;$('#purchase').hidden=$('#disclosure').hidden=false;$('#pix').hidden=!pix}
}).catch(()=>{});
let request=0;
async function access(key){
 const id=++request;$('#result').textContent=words()[3];
 try{
  for(let i=0;i<40&&request===id;i++){
   const r=await fetch('/api/access',{method:'POST',body:key,redirect:'error'});
   if(r.status===200){location.replace('/jogar/');return}
   if(r.status!==202)break;
   await new Promise(done=>setTimeout(done,3000))
  }
 }catch{}
 if(id===request)$('#result').textContent=words()[4]
}
$('#login').onsubmit=e=>{e.preventDefault();access($('#accessKey').value.trim())};
if(location.hash.startsWith('#access=')||new URLSearchParams(location.search).has('paid')){
 const key=location.hash.slice(8);history.replaceState(null,'','/#login');$('#login').scrollIntoView();access(key)
}
