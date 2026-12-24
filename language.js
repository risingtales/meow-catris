(()=>{
const locales={pt:'🇧🇷 Português',en:'🇺🇸 English',es:'🇪🇸 Español',fr:'🇫🇷 Français',de:'🇩🇪 Deutsch',it:'🇮🇹 Italiano',ru:'🇷🇺 Русский',ja:'🇯🇵 日本語',ko:'🇰🇷 한국어',zh:'🇨🇳 简体中文',tr:'🇹🇷 Türkçe',id:'🇮🇩 Indonesia'};
const keys=Object.keys(locales);
let code;try{code=localStorage.getItem('meow.lang')}catch{}
if(!keys.includes(code))code=(navigator.languages||[navigator.language]).map(s=>s.split('-')[0]).find(k=>keys.includes(k))||'en';
const rows=`Seu perfil|Your profile|Tu perfil|Profil|Dein Profil|Profilo|Профиль|プロフィール|프로필|个人资料|Profilin|Profil
Continuar jornada|Continue|Continuar|Continuer|Weiter|Continua|Продолжить|つづきから|계속하기|继续游戏|Devam et|Lanjutkan
Seu progresso fica neste navegador.|Progress saved in this browser.|Guardado en este navegador.|Progression enregistrée ici.|Fortschritt in diesem Browser gespeichert.|Progressi salvati nel browser.|Прогресс хранится в браузере.|進行状況はこのブラウザに保存されます。|진행 상황은 이 브라우저에 저장됩니다.|进度保存在此浏览器。|İlerleme bu tarayıcıda saklanır.|Progres tersimpan di peramban ini.
▶ JOGAR AGORA|▶ PLAY NOW|▶ JUGAR|▶ JOUER|▶ SPIELEN|▶ GIOCA|▶ ИГРАТЬ|▶ プレイ|▶ 플레이|▶ 开始游戏|▶ OYNA|▶ MAIN
Ativar som|Sound on|Activar sonido|Activer le son|Ton an|Attiva audio|Включить звук|音声オン|소리 켜기|开启声音|Sesi aç|Suara aktif
Silenciar|Mute|Silenciar|Couper le son|Stumm|Silenzia|Без звука|消音|음소거|静音|Sessiz|Bisukan
Ajustes|Settings|Ajustes|Réglages|Optionen|Opzioni|Настройки|設定|설정|设置|Ayarlar|Setelan
Ajustes do jogo|Game settings|Ajustes del juego|Réglages du jeu|Spieloptionen|Opzioni di gioco|Настройки игры|ゲーム設定|게임 설정|游戏设置|Oyun ayarları|Pengaturan
Gráficos|Graphics|Gráficos|Graphismes|Grafik|Grafica|Графика|画質|그래픽|画质|Grafikler|Grafis
Automático|Auto|Automático|Auto|Auto|Auto|Авто|自動|자동|自动|Otomatik|Otomatis
Qualidade máxima|Max quality|Calidad máxima|Qualité max.|Maximal|Qualità max|Максимум|最高画質|최고 화질|最高画质|En yüksek|Maksimal
Economia|Power saver|Ahorro|Économie|Sparmodus|Risparmio|Экономия|省電力|절전|节能|Tasarruf|Hemat daya
Contraste da grade|Grid contrast|Contraste|Contraste|Kontrast|Contrasto|Контраст|マスの濃さ|격자 대비|网格对比度|Izgara kontrastı|Kontras kisi
Distância da câmera|Camera distance|Distancia|Distance|Kameraabstand|Distanza|Расстояние|カメラ距離|카메라 거리|镜头距离|Kamera uzaklığı|Jarak kamera
Movimento da câmera|Camera motion|Movimiento|Mouvement|Bewegung|Movimento|Движение|カメラの動き|카메라 움직임|镜头移动|Kamera hareketi|Gerak kamera
Música|Music|Música|Musique|Musik|Musica|Музыка|音楽|음악|音乐|Müzik|Musik
Efeitos e miados|Effects & meows|Efectos|Effets|Effekte|Effetti|Эффекты|効果音|효과음|音效|Efektler|Efek
Ambiente|Ambience|Ambiente|Ambiance|Umgebung|Ambiente|Окружение|環境音|환경음|环境音|Ortam|Suasana
Restaurar ajustes|Reset settings|Restablecer|Réinitialiser|Zurücksetzen|Ripristina|Сбросить|初期設定|초기화|重置设置|Sıfırla|Atur ulang
Som|Sound|Sonido|Son|Ton|Suono|Звук|音声|소리|声音|Ses|Suara
Reiniciar|Restart|Reiniciar|Rejouer|Neustart|Ricomincia|Заново|リセット|다시 시작|重新开始|Yeniden|Ulang
Bandeja|Tray|Bandeja|Plateau|Ablage|Vassoio|Лоток|トレー|트레이|托盘|Tepsi|Baki
Mão esquerda|Left hand|Zurdo|Gaucher|Links|Mancino|Левая|左手|왼손|左手|Sol el|Kiri
Mão direita|Right hand|Diestro|Droitier|Rechts|Destro|Правая|右手|오른손|右手|Sağ el|Kanan
Guardar|Put back|Guardar|Ranger|Ablegen|Riponi|Убрать|戻す|되돌리기|放回|Geri koy|Simpan
Redes|Social|Redes|Réseaux|Sozial|Social|Сети|SNS|소셜|社交|Sosyal|Sosial
Carinho|Pet|Acariciar|Câlin|Streicheln|Coccole|Гладить|なでる|쓰다듬기|抚摸|Sev|Elus
Arrastar|Drag|Arrastrar|Glisser|Ziehen|Trascina|Тянуть|ドラッグ|끌기|拖动|Sürükle|Geser
Escova|Brush|Cepillo|Brosse|Bürste|Spazzola|Щётка|ブラシ|빗|梳子|Fırça|Sikat
💡 Dica|💡 Hint|💡 Pista|💡 Indice|💡 Tipp|💡 Aiuto|💡 Совет|💡 ヒント|💡 힌트|💡 提示|💡 İpucu|💡 Petunjuk
↔ Espelhar|↔ Mirror|↔ Reflejar|↔ Miroir|↔ Spiegeln|↔ Rifletti|↔ Отразить|↔ 反転|↔ 반전|↔ 镜像|↔ Yansıt|↔ Cermin
Mapa|Map|Mapa|Carte|Karte|Mappa|Карта|マップ|지도|地图|Harita|Peta
Café|Café|Café|Café|Café|Caffè|Кафе|カフェ|카페|咖啡馆|Kafe|Kafe
Criar|Create|Crear|Créer|Bauen|Crea|Создать|作る|만들기|创建|Oluştur|Buat
Gato|Cat|Gato|Chat|Katze|Gatto|Кот|猫|고양이|猫|Kedi|Kucing
Menu|Menu|Menú|Menu|Menü|Menu|Меню|メニュー|메뉴|菜单|Menü|Menu
Fechar|Close|Cerrar|Fermer|Schließen|Chiudi|Закрыть|閉じる|닫기|关闭|Kapat|Tutup
Girar|Rotate|Girar|Tourner|Drehen|Ruota|Вращать|回転|회전|旋转|Döndür|Putar
Inverter|Flip|Invertir|Retourner|Wenden|Inverti|Зеркало|反転|반전|翻转|Çevir|Balik
Posição|Position|Posición|Position|Position|Posizione|Позиция|位置|위치|位置|Konum|Posisi
Encaixar|Place|Colocar|Placer|Setzen|Posa|Положить|置く|놓기|放置|Yerleştir|Pasang
Toque num gato ou use Gato|Tap a cat or press Cat|Toca un gato o pulsa Gato|Touche un chat ou le bouton Chat|Tippe auf eine Katze oder auf Katze|Tocca un gatto o premi Gatto|Выбери кота или нажми «Кот»|猫をタップするか「猫」を押そう|고양이를 터치하세요|点按猫咪或猫按钮|Bir kediye dokun|Ketuk kucing atau tekan Kucing
tente girar|try rotating|prueba a girar|essaie de tourner|drehen|prova a ruotare|поверни|回してみよう|회전해 보세요|试着旋转|döndür|coba putar
Escolha um gato primeiro|Pick a cat first|Elige un gato|Choisis un chat|Wähle eine Katze|Scegli un gatto|Выбери кота|猫を選んでね|고양이를 고르세요|先选一只猫|Bir kedi seç|Pilih kucing
Fase|Level|Nivel|Niveau|Level|Livello|Уровень|ステージ|레벨|关卡|Bölüm|Level
mov.|moves|mov.|coups|Züge|mosse|ходов|手|수|步|hamle|gerak
Baú de estrelas|Star chest|Cofre estelar|Coffre étoilé|Sternentruhe|Scrigno di stelle|Сундук звёзд|星の宝箱|별 상자|星星宝箱|Yıldız sandığı|Peti bintang
Próxima fase|Next level|Siguiente nivel|Niveau suivant|Weiter|Livello successivo|Дальше|次のステージ|다음 레벨|下一关|Sonraki bölüm|Level berikut
Compartilhar|Share|Compartir|Partager|Teilen|Condividi|Поделиться|共有|공유|分享|Paylaş|Bagikan
Voltar à jornada|Back to journey|Volver al viaje|Retour au voyage|Zurück|Torna al viaggio|Вернуться|旅に戻る|여정으로|返回旅程|Yolculuğa dön|Kembali
Abrir baú no mapa|Open chest on map|Abrir cofre|Ouvrir le coffre|Truhe öffnen|Apri scrigno|Открыть сундук|宝箱を開ける|상자 열기|打开宝箱|Sandığı aç|Buka peti
Nome|Name|Nombre|Nom|Name|Nome|Имя|名前|이름|名字|Ad|Nama
Trocar perfil|Switch profile|Cambiar perfil|Changer de profil|Profil wechseln|Cambia profilo|Сменить профиль|プロフィール変更|프로필 변경|切换资料|Profil değiştir|Ganti profil
Voltar ao jogo|Back to game|Volver al juego|Retour au jeu|Zurück zum Spiel|Torna al gioco|К игре|ゲームに戻る|게임으로|返回游戏|Oyuna dön|Kembali bermain
Criar fase|Create level|Crear nivel|Créer un niveau|Level bauen|Crea livello|Создать уровень|ステージ作成|레벨 만들기|创建关卡|Bölüm oluştur|Buat level
Validar e salvar|Check and save|Validar y guardar|Vérifier et sauver|Prüfen und speichern|Verifica e salva|Проверить и сохранить|確認して保存|확인 후 저장|验证并保存|Kontrol et ve kaydet|Periksa dan simpan
Importar|Import|Importar|Importer|Importieren|Importa|Импорт|読込|가져오기|导入|İçe aktar|Impor
Desafiar amigo|Challenge a friend|Desafiar a un amigo|Défier un ami|Freund herausfordern|Sfida un amico|Вызвать друга|友達に挑戦|친구에게 도전|挑战好友|Arkadaşına meydan oku|Tantang teman
Copiar|Copy|Copiar|Copier|Kopieren|Copia|Копировать|コピー|복사|复制|Kopyala|Salin
Paisagens|Scenery|Paisajes|Paysages|Kulissen|Paesaggi|Пейзажи|風景|풍경|场景|Manzara|Pemandangan
Carregando…|Loading…|Cargando…|Chargement…|Laden…|Caricamento…|Загрузка…|読み込み中…|로딩 중…|加载中…|Yükleniyor…|Memuat…
Sair|Sign out|Salir|Déconnexion|Abmelden|Esci|Выйти|ログアウト|로그아웃|退出|Çıkış|Keluar
Idioma|Language|Idioma|Langue|Sprache|Lingua|Язык|言어|语言|Dil|Bahasa`.split('\n').map(r=>r.split('|'));
rows.push(...`Clube da soneca|Nap club|Club de la siesta|Club de la sieste|Schlummerclub|Club del pisolino|Клуб сонь|お昼寝クラブ|낮잠 클럽|午睡俱乐部|Şekerleme kulübü|Klub tidur siang
Um lugar para cada gatinho. Arraste para encaixar e pressione R para girar.|Find a spot for each cat. Drag to place and press R to rotate.|Busca un lugar para cada gato. Arrastra y pulsa R para girar.|Une place pour chaque chat. Fais glisser et utilise R pour tourner.|Ziehe jede Katze an ihren Platz. Mit R drehst du sie.|Trascina ogni gatto al suo posto. Premi R per ruotarlo.|Перетащи котят на свои места. Нажми R для поворота.|子猫をドラッグして配置。Rで回転できます。|고양이를 끌어서 놓고 R 키로 회전하세요.|拖动猫咪找到合适的位置，按 R 键旋转。|Kedileri sürükleyerek yerleştir. Döndürmek için R tuşuna bas.|Seret kucing ke tempatnya. Tekan R untuk memutar.
Pinte na grade · toque nos nomes para adicionar.|Paint the grid and tap names to add cats.|Pinta y toca los nombres para añadir gatos.|Colorie la grille et touche les noms pour ajouter des chats.|Male im Raster und tippe auf Namen, um Katzen hinzuzufügen.|Colora la griglia e tocca i nomi per aggiungere gatti.|Закрась клетки и выбери котят по имени.|マスを塗り、名前をタップして猫を追加。|칸을 칠하고 이름을 눌러 고양이를 추가하세요.|涂色后点名字添加猫咪。|Kareleri boya ve isimlere dokunarak kedi ekle.|Warnai kisi dan ketuk nama untuk menambah kucing.
Bandeja · toque para retirar|Tray · tap to remove|Bandeja · toca para quitar|Plateau · touche pour retirer|Ablage · zum Entfernen tippen|Vassoio · tocca per togliere|Лоток · нажми, чтобы убрать|タップで外す|터치하여 제거|点击移除|Çıkarmak için dokun|Ketuk untuk menghapus
Sol|Sun|Sol|Soleil|Sonne|Sole|Солнце|日差し|햇살|阳光|Güneş|Matahari
Tapete|Rug|Alfombra|Tapis|Teppich|Tappeto|Ковёр|ラグ|러그|地毯|Halı|Karpet
Chinelo|Slipper|Zapatilla|Chausson|Hausschuh|Ciabatta|Тапок|スリッパ|슬리퍼|拖鞋|Terlik|Sandal
Caixa|Box|Caja|Boîte|Kiste|Scatola|Коробка|箱|상자|箱子|Kutu|Kotak
Lã|Yarn|Lana|Laine|Wolle|Lana|Пряжа|毛糸|실|毛线|Yün|Benang
Robô|Robot|Robot|Robot|Roboter|Robot|Робот|ロボット|로봇|机器人|Robot|Robot
Apagar|Erase|Borrar|Effacer|Löschen|Cancella|Стереть|消す|지우기|擦除|Sil|Hapus
Tentar novamente|Retry|Reintentar|Réessayer|Erneut versuchen|Riprova|Повторить|再試行|다시 시도|重试|Tekrar dene|Coba lagi
Prado luminoso|Glowing meadow|Prado luminoso|Prairie lumineuse|Leuchtwiese|Prato luminoso|Сияющий луг|光る草原|빛나는 초원|发光草地|Işıltılı çayır|Padang bercahaya
Praia Tropical|Tropical Beach|Playa tropical|Plage tropicale|Tropenstrand|Spiaggia tropicale|Тропический пляж|南国の浜辺|열대 해변|热带海滩|Tropik plaj|Pantai tropis
Jardim Zen|Zen Garden|Jardín zen|Jardin zen|Zen-Garten|Giardino zen|Сад дзен|禅の庭|젠 정원|禅意花园|Zen bahçesi|Taman zen
Loft Pôr do Sol|Sunset Loft|Loft al atardecer|Loft au crépuscule|Abendloft|Loft al tramonto|Лофт на закате|夕暮れのロフト|노을 다락방|日落阁楼|Gün batımı|Loteng senja
Chalé na Neve|Snowy Chalet|Cabaña nevada|Chalet enneigé|Schneehütte|Chalet innevato|Снежный домик|雪の山荘|눈 덮인 산장|雪中小屋|Karlı dağ evi|Pondok salju`.split('\n').map(s=>s.split('|')));
rows.push(...`Encaixe um gato para servir o peixe|Place a cat before serving fish|Coloca un gato antes de servir el pescado|Place un chat avant de servir le poisson|Setze zuerst eine Katze ein|Sistema un gatto prima di servire il pesce|Сначала уложи котёнка|先に猫を置いてね|고양이를 먼저 놓으세요|先放好一只猫再喂鱼|Önce bir kedi yerleştir|Letakkan kucing dahulu
Encaixe {cat} nas casas verdes|Place {cat} on the green tiles|Coloca a {cat} en las casillas verdes|Place {cat} sur les cases vertes|Setze {cat} auf die grünen Felder|Metti {cat} nelle caselle verdi|Положи {cat} на зелёные клетки|{cat}を緑のマスに置こう|{cat}을 초록 칸에 놓으세요|将{cat}放在绿色格子里|{cat} yeşil karelere gelsin|Taruh {cat} di kotak hijau
Toque no chão para decorar|Tap the floor to decorate|Toca el suelo para decorar|Touche le sol pour décorer|Zum Dekorieren Boden antippen|Tocca il pavimento per decorare|Нажми на пол для размещения|床をタップして飾ろう|바닥을 터치하세요|点击地面装饰|Süslemek için zemine dokun|Ketuk lantai untuk menghias
Escolha um espaço livre|Choose a free spot|Elige un espacio libre|Choisis une place libre|Freien Platz wählen|Scegli uno spazio libero|Выбери свободное место|空き場所を選択|빈칸을 선택하세요|请选择空位|Boş bir yer seç|Pilih tempat kosong
Ganhe mais estrelas na jornada|Earn more stars|Gana más estrellas|Gagne plus d’étoiles|Mehr Sterne sammeln|Ottieni più stelle|Собери больше звёзд|星を集めよう|별을 더 모으세요|收集更多星星|Daha çok yıldız kazan|Dapatkan bintang lagi
Pelo|Coat|Pelaje|Pelage|Fell|Pelo|Шерсть|毛色|털|毛色|Tüy|Bulu
Olhos|Eyes|Ojos|Yeux|Augen|Occhi|Глаза|目|눈|眼睛|Gözler|Mata
Orelhas|Ears|Orejas|Oreilles|Ohren|Orecchie|Уши|耳|귀|耳朵|Kulaklar|Telinga
Acessório|Accessory|Accesorio|Accessoire|Zubehör|Accessorio|Аксессуар|アクセサリー|장식|配饰|Aksesuar|Aksesori
Arranhador|Scratcher|Rascador|Griffoir|Kratzbaum|Tiragraffi|Когтеточка|爪とぎ|스크래처|猫抓板|Tırmalama|Penggaruk
Almofada|Cushion|Cojín|Coussin|Kissen|Cuscino|Подушка|クッション|쿠션|软垫|Yastık|Bantal
Fonte|Fountain|Fuente|Fontaine|Brunnen|Fontana|Фонтан|噴水|분수|喷泉|Çeşme|Air mancur
Costela-de-adão|Monstera|Monstera|Monstera|Monstera|Monstera|Монстера|モンステラ|몬스테라|龟背竹|Devetabanı|Monstera
Luminária|Lamp|Lámpara|Lampe|Lampe|Lampada|Лампа|ランプ|조명|灯|Lamba|Lampu
Tigela|Bowl|Cuenco|Bol|Napf|Ciotola|Миска|ボウル|그릇|碗|Kase|Mangkuk
moedas|coins|monedas|pièces|Münzen|monete|монет|コイン|코인|金币|para|koin
Baú|Chest|Cofre|Coffre|Truhe|Scrigno|Сундук|宝箱|상자|宝箱|Sandık|Peti
Jogar|Play|Jugar|Jouer|Spielen|Gioca|Играть|プレイ|플레이|开始|Oyna|Main
Trilha|Journey|Viaje|Voyage|Reise|Viaggio|Путь|旅|여정|旅程|Yolculuk|Perjalanan
Jardim de sakura|Sakura Garden|Jardín de sakura|Jardin de sakura|Sakura-Garten|Giardino sakura|Сад сакуры|桜の庭|벚꽃 정원|樱花庭院|Sakura bahçesi|Taman sakura
Lagoa de hortelã|Mint Pond|Laguna de menta|Lac de menthe|Minzsee|Lago di menta|Мятный пруд|ミントの池|민트 연못|薄荷湖|Nane gölü|Kolam mint
Campo de lavanda|Lavender Field|Campo de lavanda|Champ de lavande|Lavendelfeld|Campo di lavanda|Лавандовое поле|ラベンダー畑|라벤더 들판|薰衣草田|Lavanta tarlası|Ladang lavender
Pomar de mel|Honey Orchard|Huerto de miel|Verger de miel|Honiggarten|Frutteto di miele|Медовый сад|はちみつ果樹園|꿀 과수원|蜂蜜果园|Bal bahçesi|Kebun madu
Bosque de cogumelos|Mushroom Woods|Bosque de setas|Bois aux champignons|Pilzwald|Bosco di funghi|Грибной лес|キノコの森|버섯 숲|蘑菇林|Mantar ormanı|Hutan jamur
Clareira lunar|Moonlit Glade|Claro lunar|Clairière lunaire|Mondlichtung|Radura lunare|Лунная поляна|月の広場|달빛 공터|月光林地|Ay ışığı|Padang bulan
Vale do pêssego|Peach Valley|Valle del melocotón|Vallée des pêches|Pfirsichtal|Valle delle pesche|Долина персиков|桃の谷|복숭아 계곡|桃花谷|Şeftali vadisi|Lembah persik
Aurora polar|Northern Lights|Aurora polar|Aurore boréale|Polarlicht|Aurora boreale|Северное сияние|オーロラ|오로라|极光|Kutup ışıkları|Aurora`.split('\n').map(s=>s.split('|')));
rows.push(...`+1 de cada booster|+1 of each boost|+1 de cada ayuda|+1 de chaque bonus|Je ein Bonus|+1 per potenziamento|+1 каждого бонуса|各アイテム +1|아이템별 +1|每种道具 +1|Her güçten +1|Tiap bonus +1
Próximo baú em|Next chest in|Próximo cofre en|Prochain coffre dans|Nächste Truhe in|Prossimo scrigno tra|До сундука|次の宝箱まで|다음 상자까지|下个宝箱还需|Sonraki sandık|Peti berikutnya
Sem solução confirmada · ajuste as peças|No solution found · adjust the pieces|Sin solución · ajusta las piezas|Pas de solution · ajuste les pièces|Keine Lösung · Teile ändern|Nessuna soluzione · modifica i pezzi|Нет решения · измени фигуры|ピースを調整してください|조각을 조정하세요|请调整拼块|Parçaları değiştir|Sesuaikan kepingan
Mude a paisagem sem mover os gatos.|Change the scenery without moving the cats.|Cambia el paisaje sin mover los gatos.|Change le décor sans déplacer les chats.|Ändere die Landschaft ohne die Katzen zu bewegen.|Cambia scenario senza spostare i gatti.|Смени пейзаж, не двигая котят.|猫を動かさずに背景を変更。|고양이는 그대로 두고 배경만 바꿔요.|更换背景，猫咪位置不变。|Kedilere dokunmadan manzarayı değiştir.|Ganti latar tanpa menggeser kucing.
Ranking global|Leaderboard|Clasificación|Classement|Rangliste|Classifica|Рейтинг|ランキング|순위|排行榜|Sıralama|Peringkat
Por fase|By level|Por nivel|Par niveau|Pro Level|Per livello|По уровню|ステージ別|레벨별|按关卡|Bölüme göre|Per level
Competição local · bots simulados|Local match · simulated bots|Competición local · bots|Partie locale · robots|Lokal · Bots|Gara locale · bot|Игра с ботами|ローカル対戦・ボット|로컬 경기 · 봇|本地对战 · 机器人|Yerel oyun · botlar|Lokal · bot
Criação|Custom|Creación|Création|Eigenes Level|Creazione|Своя игра|カスタム|사용자 지정|自定义|Özel|Kustom
Reações ligadas|Reactions on|Reacciones activadas|Réactions activées|Reaktionen an|Reazioni attive|Реакции вкл.|リアクションオン|반응 켜짐|开启互动|Tepkiler açık|Reaksi aktif
Reações desligadas|Reactions off|Reacciones desactivadas|Réactions désactivées|Reaktionen aus|Reazioni disattivate|Реакции выкл.|リアクションオフ|반응 꺼짐|关闭互动|Tepkiler kapalı|Reaksi nonaktif`.split('\n').map(s=>s.split('|')));
const dict=new Map(rows.map(row=>[row[0],row[keys.indexOf(code)]]));
function tr(s){
 if(code==='pt'||typeof s!=='string')return s;
 if(dict.has(s))return dict.get(s);
 s=s.replace('+1 de cada booster',dict.get('+1 de cada booster')).replace('Próximo baú em',dict.get('Próximo baú em')).replace(/ estrelas$/,' ★');
 if(s==='Selecione um gatinho primeiro')return dict.get('Escolha um gato primeiro');
 const hint=s.match(/^Encaixe (.+) nas casas verdes$/);
 if(hint)return dict.get('Encaixe {cat} nas casas verdes').replace('{cat}',()=>hint[1]);
 if(s.startsWith('Trilha de '))return dict.get('Trilha')+' · '+s.slice(10);
 s=s.replace(/^(Baú|Jogar|Arranhador|Almofada|Fonte|Costela-de-adão|Luminária|Tigela|Bandeja) (?=[0-9✓·])/,(_,k)=>dict.get(k)+' ').replace(' moedas',' '+dict.get('moedas'));
 if(/^(Acordando os gatinhos|Abrindo o cantinho|Arrumando o cenário|Preparando |Acendendo as luzes|Finalizando a pelagem)/.test(s))return dict.get('Carregando…');
 return s.replace(/^(⟳ |🔊 |🔈 )(.+)$/u,(_,a,b)=>a+(dict.get(b)||b)).replace(/^Fase (?=\d)/,dict.get('Fase')+' ').replace(' mov.',' '+dict.get('mov.')).replace(' · tente girar',' · '+dict.get('tente girar')).replace(/ · (\d+) de (\d+)$/,' · $1 / $2')
}
document.documentElement.lang=code==='pt'?'pt-BR':code==='zh'?'zh-Hans':code;
window.meowText=tr;
window.languageMenu=parent=>{
 const pick=document.createElement('select');pick.setAttribute('aria-label',tr('Idioma'));pick.className='meowLang';
 for(const k of keys)pick.add(new Option(locales[k].slice(5),k));
 const prefix=location.protocol==='file:'?'./dist/flags/':'/flags/';
 pick.style.backgroundImage='url('+prefix+({pt:'br',en:'us',ja:'jp',ko:'kr',zh:'cn'}[code]||code)+'.svg)';
 Object.assign(pick.style,{backgroundPosition:'10px center',backgroundSize:'22px auto',backgroundRepeat:'no-repeat',paddingLeft:'38px'});
 pick.value=code;pick.onchange=()=>{try{localStorage.setItem('meow.lang',pick.value)}catch{}location.reload()};parent.append(pick)
};
languageMenu(document.querySelector('#entry'));
if(code==='pt')return;
function text(n){
 if(n.nodeType!==3||!n.parentElement||n.length>180||n.parentElement.closest('svg,script,style,textarea,[data-sticker],#liveMsgs,.meowLang'))return;
 const old=n.data.trim(),next=tr(old);
 if(old&&next!==old){if(n.parentElement.tagName==='OPTION'&&!n.parentElement.hasAttribute('value'))n.parentElement.value=old;n.data=n.data.replace(old,next)}
}
function walk(n){
 if(n.nodeType===3)return text(n);
 if(n.nodeType!==1||n.matches('svg,script,style'))return;
 const it=document.createTreeWalker(n,NodeFilter.SHOW_TEXT);while(it.nextNode())text(it.currentNode)
}
walk(document.body);
new MutationObserver(ms=>{for(const m of ms)if(m.type==='characterData')text(m.target);else for(const n of m.addedNodes)walk(n)}).observe(document.body,{subtree:true,childList:true,characterData:true});
})();
