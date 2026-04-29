(function () {
  const SUPPORTED_LANGUAGES = ["en", "fr", "de", "tr"];
  const STORAGE_KEY = "allods-guide-language";
  const GUIDE_PAGES = new Set([
    "index.html",
    "2.html",
    "3.html",
    "4.html",
    "categories.html",
    "story.html",
    "worls_secrets.html",
    "guilds.html",
    "activities.html",
    "equipment.html",
    "stats.html",
    "equipment_improvement.html",
    "seasons_layers.html",
    "dragon_tears.html",
    "class_change.html",
    "map.html",
    "library.html",
    "dragon_form.html",
    "classes.html",
    "aspects.html",
  ]);
  const LANGUAGE_LABELS = {
    en: "Language",
    fr: "Langue",
    de: "Sprache",
    tr: "Dil",
  };

  const ICONS = {
    mail: '<img class="img-icon" draggable="false" src="./assets/img/pages/story/mail.png"/>',
    magicScroll:
      '<img class="img-icon" draggable="false" src="./assets/img/slides/magic_scroll.png"/>',
    secret:
      '<img class="img-icon" draggable="false" src="./assets/img/pages/worls_secrets/MarkHasQuestSecret.png" style="width: 48px; height: 48px"/>',
    guild:
      '<img class="img-icon" draggable="false" src="./assets/img/pages/guilds/guild_icon.png"/>',
    matchMaking:
      '<img class="img-icon" draggable="false" src="./assets/img/pages/activities/ButtonMatchMakingNormal.png"/>',
    order:
      '<img class="img-icon" draggable="false" src="./assets/img/pages/activities/ordens_icon.png"/>',
    equipment:
      '<img class="img-icon" draggable="false" src="./assets/img/pages/equipment/ButtonEquipmentNormal.png"/>',
    insigniaDefense:
      '<img class="img-icon" draggable="false" src="./assets/img/pages/equipment/InsigniaEndurance.png"/>',
    insigniaAttack:
      '<img class="img-icon" draggable="false" src="./assets/img/pages/equipment/InsigniaPlain.png"/>',
    bagThings:
      '<img class="img-icon" draggable="false" src="./assets/img/pages/equipment/BagTabCommonSelected.png"/>',
    backpack:
      '<img class="img-icon" draggable="false" src="./assets/img/slides/backpack.png"/>',
    dragonTearMuddy:
      '<img class="img-icon" draggable="false" src="./assets/img/pages/dragon_tears/DragonTears01.png"/>',
    dragonTearClear:
      '<img class="img-icon" draggable="false" src="./assets/img/pages/dragon_tears/DragonTears02.png"/>',
    dragonTearFrozen:
      '<img class="img-icon" draggable="false" src="./assets/img/pages/dragon_tears/IMDragonTears_Blue.png"/>',
    dragonTearPure:
      '<img class="img-icon" draggable="false" src="./assets/img/pages/dragon_tears/DragonTears03.png"/>',
    loginLottery:
      '<img class="img-icon" draggable="false" src="./assets/img/pages/class_change/ButtonLoginLotteryNormal.png"/>',
    career:
      '<img class="img-icon" draggable="false" src="./assets/img/slides/career.png"/>',
  };

  const COMMON_TRANSLATIONS = {
    allCategories: {
      fr: "Toutes les catégories",
      de: "Alle Kategorien",
      tr: "Tüm kategoriler",
    },
    classesInfoHeading: {
      fr: "Informations sur les classes",
      de: "Klasseninformationen",
      tr: "Sınıf bilgileri",
    },
    classBard: {
      fr: "Barde",
      de: "Barde",
      tr: "Ozan",
    },
    classScout: {
      fr: "Éclaireur",
      de: "Kundschafter",
      tr: "İzci",
    },
    classMage: {
      fr: "Mage",
      de: "Magier",
      tr: "Büyücü",
    },
    classWarrior: {
      fr: "Guerrier",
      de: "Krieger",
      tr: "Savaşçı",
    },
    classNecromancer: {
      fr: "Nécromancien",
      de: "Nekromant",
      tr: "Nekromansır",
    },
    classPriest: {
      fr: "Prêtre",
      de: "Priester",
      tr: "Rahip",
    },
    classPaladin: {
      fr: "Paladin",
      de: "Paladin",
      tr: "Paladin",
    },
    classMystic: {
      fr: "Mystique",
      de: "Mystiker",
      tr: "Mistik",
    },
    classEngineer: {
      fr: "Ingénieur",
      de: "Ingenieur",
      tr: "Mühendis",
    },
    classDemonologist: {
      fr: "Démoniste",
      de: "Dämonologe",
      tr: "Demonolog",
    },
    classPagan: {
      fr: "Païen",
      de: "Heide",
      tr: "Pagan",
    },
  };

  const PAGE_TRANSLATIONS = {
    "story.html": {
      title: {
        fr: "Guide Ark : Histoire",
        de: "Ark-Leitfaden: Geschichte",
        tr: "Ark Rehberi: Hikâye",
      },
      story_01: {
        fr: "Histoire",
        de: "Geschichte",
        tr: "Hikâye",
      },
      story_02: {
        fr: "Au début de votre voyage dans le monde de Sarnaut, vous devez atteindre le niveau maximum de cette saison, qui est de 120 cette année. Pour cela, il faut suivre la nouvelle ligne narrative sur l’allod Kvator, accomplir la chaîne de quêtes et découvrir tous ses secrets.",
        de: "Zu Beginn deiner Reise durch die Welt von Sarnaut musst du die Höchststufe dieser Saison erreichen, die in diesem Jahr 120 beträgt. Dafür musst du die neue Handlungsreihe auf dem Allod Kvator abschließen, die Questreihe erledigen und alle Geheimnisse aufdecken.",
        tr: "Sarnaut dünyasındaki yolculuğunun başında bu sezonun maksimum seviyesine ulaşman gerekir; bu yıl bu seviye 120’dir. Bunu yapmak için Kvator allodundaki yeni hikâye hattını tamamlamalı, görev zincirini bitirmeli ve tüm sırları öğrenmelisin.",
      },
      story_03: {
        fr: `Pour débloquer la chaîne de quêtes, il faut vous adresser au postier le plus proche. Il y en a sur chaque zone, et il suffit d’appuyer sur l’icône de lettre ${ICONS.mail} sur la carte <span class="color-lyellow">(raccourci : <b>M</b>)</span>.`,
        de: `Um die Questreihe freizuschalten, musst du dich an den nächstgelegenen Postboten wenden. Es gibt sie in jeder Zone, und es genügt, auf das Briefsymbol ${ICONS.mail} auf der Karte <span class="color-lyellow">(Taste: <b>M</b>)</span> zu klicken.`,
        tr: `Görev zincirini açmak için en yakın postacıya gitmelisin. Her bölgede bir tane bulunur; haritadaki mektup simgesine ${ICONS.mail} <span class="color-lyellow">(kısayol: <b>M</b>)</span> basman yeterlidir.`,
      },
      story_04: {
        fr: "Le voyage vers Kvator commence par la lettre « Nouvelles urgentes de Kvatokh » envoyée par la Chancellerie.",
        de: "Die Reise nach Kvator beginnt mit dem Schreiben „Dringende Nachrichten aus Kvatokh“ aus der Kanzlei.",
        tr: "Kvator’a yolculuk, Kanzleiden gelen “Kvatokh’tan Acil Haberler” mektubuyla başlar.",
      },
      story_05: {
        fr: "Cette lettre vous donnera accès à la première quête, puis vous devrez vous rendre auprès du chef de votre faction pour la poursuivre.",
        de: "Dieser Brief gewährt dir Zugang zur ersten Quest; für ihre Fortsetzung musst du dich an den Anführer deiner Fraktion wenden.",
        tr: "Bu mektup ilk göreve erişim sağlar; ardından devam etmek için kendi fraksiyonunun liderine gitmelisin.",
      },
    },
    "worls_secrets.html": {
      title: {
        fr: "Guide Ark : Secrets Du Monde",
        de: "Ark-Leitfaden: Geheimnisse Der Welt",
        tr: "Ark Rehberi: Dünyanın Sırları",
      },
      worls_secrets_01: {
        fr: "Secrets du monde",
        de: "Geheimnisse der Welt",
        tr: "Dünyanın Sırları",
      },
      worls_secrets_02: {
        fr: "Au fil de vos aventures, vous pouvez fortement influencer l’histoire de Sarnaut, découvrir ses Secrets et recevoir en échange de précieuses récompenses : des points de rubis supplémentaires, des points de compétence et des pièces d’équipement. Pour cela, il faut accomplir les quêtes de l’histoire et vaincre de puissants adversaires.",
        de: "Im Verlauf deiner Abenteuer kannst du die Geschichte von Sarnaut spürbar beeinflussen, seine Geheimnisse enthüllen und dafür wertvolle Belohnungen erhalten: zusätzliche Rubinpunkte, Fertigkeitspunkte und Ausrüstungsgegenstände. Dafür musst du Story-Quests abschließen und mächtige Gegner besiegen.",
        tr: "Maceraların sırasında Sarnaut’un tarihini önemli ölçüde etkileyebilir, onun Sırlarını öğrenebilir ve bunun karşılığında değerli ödüller alabilirsin: ek rubi puanları, beceri puanları ve ekipman parçaları. Bunu yapmak için hikâye görevlerini tamamlamalı ve güçlü düşmanları yenmelisin.",
      },
      worls_secrets_03: {
        fr: `Pour voir quelles quêtes doivent être accomplies afin de terminer un Secret, ouvrez le Journal des quêtes ${ICONS.magicScroll} <span class="color-lyellow">(raccourci : <b>L</b>)</span>, puis cliquez sur l’onglet spécial ${ICONS.secret}.`,
        de: `Um zu sehen, welche Quests für den Abschluss eines Geheimnisses notwendig sind, öffne das Questbuch ${ICONS.magicScroll} <span class="color-lyellow">(Taste: <b>L</b>)</span> und klicke anschließend auf die besondere Registerkarte ${ICONS.secret}.`,
        tr: `Bir Sırrı tamamlamak için hangi görevlerin yapılması gerektiğini görmek istiyorsan Görev Günlüğü’nü ${ICONS.magicScroll} <span class="color-lyellow">(kısayol: <b>L</b>)</span> aç ve ardından özel sekmeye ${ICONS.secret} tıkla.`,
      },
      worls_secrets_04: {
        fr: "Dans cette section du journal, vous trouverez aussi bien les Secrets du monde non encore accomplis et leurs indices que ceux que vous avez déjà terminés et pour lesquels vous avez reçu une récompense.",
        de: "In diesem Abschnitt des Journals findest du sowohl noch nicht abgeschlossene Weltgeheimnisse mitsamt ihren Hinweisen als auch jene, die du bereits vollendet und für die du eine Belohnung erhalten hast.",
        tr: "Günlüğün bu bölümünde hem henüz tamamlamadığın Dünya Sırlarını ve onlara ait ipuçlarını hem de tamamlayıp ödülünü aldığın sırları bulursun.",
      },
      worls_secrets_05: {
        fr: `Après avoir terminé ce type de quêtes, adressez-vous au Gardien des Secrets ${ICONS.secret}, qui attend les héros dans la capitale de votre faction : Lyubomudr Somov dans la tour d’Aidenus et Mark Staritsyn au deuxième étage de l’Œil du Monde. Pour cela, il suffit d’appuyer sur l’icône voulue sur la mini-carte.`,
        de: `Nach Abschluss solcher Quests solltest du dich unbedingt an den Hüter der Geheimnisse ${ICONS.secret} wenden, der in der Hauptstadt deiner Fraktion auf Helden wartet: Ljubomudr Somow im Turm des Aidenus und Mark Starizyn im zweiten Stock des Auges der Welt. Dafür genügt es, das gewünschte Symbol auf der Minikarte anzuklicken.`,
        tr: `Bu tür görevleri tamamladıktan sonra mutlaka fraksiyon başkentinde kahramanları bekleyen Sırların Koruyucusu ${ICONS.secret} ile konuş: Aidenus Kulesi’ndeki Lyubomudr Somov ve Dünya’nın Gözü’nün ikinci katındaki Mark Staritsyn. Bunun için mini haritadaki ilgili simgeye tıklaman yeterlidir.`,
      },
      worls_secrets_06: {
        fr: "Ce sont eux qui vous diront à quel point le mystère que vous avez résolu s’est révélé important, puis vous récompenseront pour vos efforts.",
        de: "Sie werden dir sagen, wie bedeutend das von dir gelöste Geheimnis war, und dich anschließend für deine Mühen belohnen.",
        tr: "Çözdüğün sırrın ne kadar önemli olduğunu sana onlar anlatacak ve ardından emeklerin için seni ödüllendirecekler.",
      },
    },
    "guilds.html": {
      title: {
        fr: "Guide Ark : Guildes",
        de: "Ark-Leitfaden: Gilden",
        tr: "Ark Rehberi: Loncalar",
      },
      guilds_01: {
        fr: "Guildes",
        de: "Gilden",
        tr: "Loncalar",
      },
      guilds_02: {
        fr: "Pour atteindre plus facilement le niveau maximum et trouver plus simplement des amis, vous pouvez rejoindre une guilde : vous y recevrez à la fois de précieux conseils de vos compagnons et une aide pour accélérer votre gain d’expérience, si la guilde possède le bonus correspondant.",
        de: "Um die Höchststufe leichter zu erreichen und einfacher Freunde zu finden, kannst du einer Gilde beitreten: Dort erhältst du sowohl wertvolle Ratschläge von deinen Gefährten als auch Hilfe beim schnelleren Sammeln von Erfahrung, sofern die Gilde über den entsprechenden Bonus verfügt.",
        tr: "Maksimum seviyeye daha kolay ulaşmak ve daha rahat arkadaş bulmak için bir loncaya katılabilirsin: orada hem yoldaşlarından değerli tavsiyeler alır hem de loncada ilgili bonus varsa daha hızlı deneyim kazanma konusunda yardım görürsün.",
      },
      guilds_03: {
        fr: "L’entrée dans une guilde ne demande aucune condition compliquée : il suffit de s’adresser à des joueurs que vous connaissez ou d’écrire dans le chat mondial que vous cherchez une invitation de guilde. Il est même possible qu’on vous invite dès votre arrivée dans la capitale, car les guildes ont toujours besoin de nouvelles recrues.",
        de: "Für den Beitritt zu einer Gilde gibt es keine komplizierten Voraussetzungen: Wende dich einfach an bekannte Spieler oder schreibe im Weltchat, dass du eine Einladung in eine Gilde suchst. Möglicherweise wirst du sogar eingeladen, sobald du die Hauptstadt betrittst, denn Gilden brauchen immer neue Rekruten.",
        tr: "Bir loncaya katılmak için karmaşık koşullar yoktur: tanıdığın oyunculara başvurman ya da dünya sohbetine bir lonca daveti aradığını yazman yeterlidir. Hatta başkente girer girmez davet alman da mümkündür; çünkü loncaların her zaman yeni acemilere ihtiyacı vardır.",
      },
      guilds_04: {
        fr: `Après avoir accepté l’invitation, il suffit d’appuyer sur l’icône de guilde ${ICONS.guild} <span class="color-lyellow">(raccourci : <b>G</b>)</span> pour tout savoir sur la guilde que vous avez rejointe : voir ses membres, ses dernières nouvelles, ses informations et tous les bonus disponibles :`,
        de: `Nachdem du die Einladung angenommen hast, musst du nur auf das Gildensymbol ${ICONS.guild} <span class="color-lyellow">(Taste: <b>G</b>)</span> klicken, um alles über die Gilde zu erfahren, der du beigetreten bist: ihre Mitglieder, die neuesten Nachrichten, Informationen über sie und alle verfügbaren Boni:`,
        tr: `Daveti kabul ettikten sonra katıldığın lonca hakkında her şeyi öğrenmek için lonca simgesine ${ICONS.guild} <span class="color-lyellow">(kısayol: <b>G</b>)</span> tıklaman yeterlidir: üyeleri, son haberleri, lonca bilgileri ve mevcut tüm bonuslar burada görünür:`,
      },
      guilds_05: {
        fr: "Et pour communiquer avec vos compagnons de guilde, vous pouvez toujours utiliser l’onglet spécial du chat. Il suffit d’appuyer sur la touche Enter et de choisir l’onglet voulu à l’aide de la flèche à gauche :",
        de: "Und um mit deinen Gildenkameraden zu sprechen, kannst du jederzeit den speziellen Tab im Chat verwenden. Drücke einfach Enter und wähle links über den Pfeil den gewünschten Reiter aus:",
        tr: "Lonca arkadaşlarınla iletişim kurmak için sohbetin özel sekmesini her zaman kullanabilirsin. Sadece Enter tuşuna bas ve soldaki ok üzerinden istediğin sekmeyi seç:",
      },
      guilds_06: {
        fr: "<b>N’hésitez pas à écrire dans le chat</b> : les compagnons de guilde sont toujours ravis d’aider les nouveaux venus, par un conseil ou par l’action.",
        de: "<b>Scheue dich nicht, in den Chat zu schreiben</b>: Gildenkameraden helfen Neulingen immer gern mit Rat oder Tat.",
        tr: "<b>Sohbete yazmaktan çekinme</b>: lonca arkadaşları yeni oyunculara fikirle de eylemle de yardım etmekten her zaman mutluluk duyar.",
      },
    },
    "activities.html": {
      title: {
        fr: "Guide Ark : Activités",
        de: "Ark-Leitfaden: Aktivitäten",
        tr: "Ark Rehberi: Etkinlikler",
      },
      activities_01: {
        fr: "Activités",
        de: "Aktivitäten",
        tr: "Etkinlikler",
      },
      activities_02: {
        fr: "Dans le monde d’Allods Online, chaque joueur peut choisir sa propre voie de progression et les activités qui lui conviennent le mieux. Nous allons vous présenter les principales.",
        de: "In der Welt von Allods Online kann jeder Spieler seinen eigenen Entwicklungsweg und die Aktivitäten wählen, die ihm am besten liegen. Wir stellen dir die wichtigsten vor.",
        tr: "Allods Online dünyasında her oyuncu kendi gelişim yolunu ve kendisine en uygun etkinlikleri seçebilir. Biz de en önemlilerini anlatacağız.",
      },
      activities_03: {
        fr: "Îles astrales",
        de: "Astralinseln",
        tr: "Astral Adalar",
      },
      activities_04: {
        fr: `Pour accéder à ces îles, utilisez la fenêtre Recherche de groupe ${ICONS.matchMaking} <span class="color-lyellow">(raccourci : <b>Ctrl+M</b>)</span> puis l’onglet <b>Aventures</b>. Il faudra ensuite choisir le rôle souhaité et cliquer sur <b>Rejoindre</b>.`,
        de: `Um auf solche Inseln zu gelangen, verwende das Fenster Gruppensuche ${ICONS.matchMaking} <span class="color-lyellow">(Taste: <b>Ctrl+M</b>)</span> und den Reiter <b>Abenteuer</b>. Anschließend musst du die gewünschte Rolle auswählen und auf <b>Beitreten</b> klicken.`,
        tr: `Bu adalara ulaşmak için Grup Arama penceresini ${ICONS.matchMaking} <span class="color-lyellow">(kısayol: <b>Ctrl+M</b>)</span> ve ardından <b>Maceralar</b> sekmesini kullan. Sonra istediğin rolü seçip <b>Katıl</b> düğmesine basmalısın.`,
      },
      activities_05: {
        fr: "Sur les îles astrales de la couche actuelle, la victoire sur les ennemis vous donnera des équipements d’efficacité variable, des ressources pour améliorer votre équipement et votre personnage, de l’or, et bien d’autres choses encore.",
        de: "Auf den Astralinseln der aktuellen Schicht erhältst du für den Sieg über Gegner Ausrüstung mit unterschiedlicher Effizienz, Ressourcen zur Verbesserung deiner Ausrüstung und deines Charakters, Gold und vieles mehr.",
        tr: "Mevcut katmanın astral adalarında düşmanları yenerek farklı verimlilik seviyelerinde ekipmanlar, ekipmanını ve karakterini geliştirmek için kaynaklar, altın ve daha birçok şey kazanırsın.",
      },
      activities_06: {
        fr: "Combats",
        de: "Kämpfe",
        tr: "Savaşlar",
      },
      activities_07: {
        fr: `Pour rejoindre une bataille ou un duel, utilisez la fenêtre Recherche de groupe ${ICONS.matchMaking} <span class="color-lyellow">(raccourci : <b>Ctrl+M</b>)</span> puis l’onglet <b>Batailles</b> et l’option <b>Bataille aléatoire</b>.`,
        de: `Um einem Gefecht oder Duell beizutreten, verwende das Fenster Gruppensuche ${ICONS.matchMaking} <span class="color-lyellow">(Taste: <b>Ctrl+M</b>)</span> und dann den Reiter <b>Schlachten</b> sowie die Option <b>Zufällige Schlacht</b>.`,
        tr: `Bir savaşa ya da düelloya katılmak için Grup Arama penceresini ${ICONS.matchMaking} <span class="color-lyellow">(kısayol: <b>Ctrl+M</b>)</span> aç, ardından <b>Savaşlar</b> sekmesine ve <b>Rastgele Savaş</b> seçeneğine git.`,
      },
      activities_08: {
        fr: "Il existe plusieurs types de batailles dans le jeu, dans lesquelles les joueurs sont envoyés de manière aléatoire. Chacune oppose deux équipes de 12 joueurs, formées au hasard à partir de différentes factions et serveurs.",
        de: "Im Spiel gibt es mehrere Arten von Schlachten, in die Spieler zufällig eingeteilt werden. An jeder nehmen zwei Teams mit je 12 Spielern teil, die zufällig aus verschiedenen Fraktionen und Servern zusammengestellt werden.",
        tr: "Oyunda oyuncuların rastgele girdiği birkaç savaş türü bulunur. Her birinde 12’şer oyuncudan oluşan iki takım yer alır ve bu takımlar farklı fraksiyonlar ile sunuculardan rastgele oluşturulur.",
      },
      activities_09: {
        fr: "Nous vous recommandons de prêter attention au <b>mode « Chaos »</b>, disponible du vendredi au dimanche, ainsi qu’à la <b>quête « Confrontation du Chaos »</b>, qui vous apportera des récompenses supplémentaires.",
        de: `Wir empfehlen dir besonders den <b>Modus „Chaos“</b>, der von Freitag bis Sonntag verfügbar ist, sowie die <b>Quest „Konfrontation des Chaos“</b>, für deren Abschluss du zusätzliche Belohnungen erhältst.`,
        tr: `Cuma ile pazar arasında açık olan <b>“Kaos” moduna</b> ve tamamlandığında ek ödüller verdiği için <b>“Kaos Karşılaşması” görevine</b> özellikle dikkat etmeni öneririz.`,
      },
      activities_10: {
        fr: "En participant aux batailles, vous pouvez obtenir des ressources pour développer votre personnage ainsi qu’une monnaie spéciale : les <b>Emblèmes de confrontation</b>. Les marchands Lognar Toropyga à Novograd et Iasskul Sekhet à Nezebgrad vendent différents objets utiles : élixirs, montures, équipements, Forme draconique, artefacts et costumes rares.",
        de: "Für Schlachten kannst du Ressourcen zur Entwicklung deines Charakters sowie eine besondere Währung erhalten: <b>Embleme der Konfrontation</b>. Die Händler Lognar Toropyga in Novograd und Iasskul Sekhet in Nezebgrad verkaufen verschiedene nützliche Waren: Elixiere, Reittiere, Ausrüstung, Drachenform, Artefakte und seltene Kostüme.",
        tr: `Savaşlardan karakter gelişimi için kaynaklar ve ayrıca özel bir para birimi olan <b>Karşılaşma Amblemleri</b> kazanabilirsin. Novograd’daki Lognar Toropyga ile Nezebgrad’daki Iasskul Sekhet; iksirler, binekler, ekipman, Ejderha Formu, eserler ve nadir kostümler gibi çeşitli faydalı ürünler satar.`,
      },
      activities_11: {
        fr: "Ordre",
        de: "Orden",
        tr: "Tarikat",
      },
      activities_12: {
        fr: "Chaque joueur ayant atteint le niveau maximum peut rejoindre l’un des trois Ordres. L’Ordre influence pratiquement toutes les activités du jeu et permet d’obtenir des récompenses supplémentaires pour la participation aux batailles et aux aventures.<br/><br/>Pour rejoindre un Ordre, il faut accomplir une chaîne de quêtes qui commence auprès de Cassandra, Domina des Destins, dans la capitale aède d’Ammra.",
        de: "Jeder Spieler, der die Höchststufe erreicht hat, kann einem von drei Orden beitreten. Der Orden betrifft praktisch alle Aktivitäten im Spiel und ermöglicht zusätzliche Belohnungen für die Teilnahme an Schlachten und Abenteuern.<br/><br/>Um einem Orden beizutreten, musst du eine Questreihe abschließen, die bei Cassandra, der Herrin der Schicksale, in der Aedischen Hauptstadt Ammra beginnt.",
        tr: "Maksimum seviyeye ulaşan her oyuncu üç Tarikattan birine katılabilir. Tarikat oyundaki neredeyse tüm etkinlikleri etkiler ve savaşlar ile maceralara katılım için ek ödüller kazanmanı sağlar.<br/><br/>Bir Tarikata katılmak için Aedlerin başkenti Ammra’daki Kaderlerin Hanımı Cassandra’dan başlayan görev zincirini tamamlaman gerekir.",
      },
      activities_13: {
        fr: `Vous pouvez consulter votre Ordre ainsi que toutes les informations qui s’y rapportent via le bouton ${ICONS.order} <span class="color-lyellow">(raccourci : <b>Ctrl+G</b>)</span> :`,
        de: `Deinen Orden und alle damit verbundenen Informationen kannst du über die Schaltfläche ${ICONS.order} <span class="color-lyellow">(Taste: <b>Ctrl+G</b>)</span> einsehen:`,
        tr: `Tarikatını ve onunla ilgili tüm bilgileri ${ICONS.order} düğmesi üzerinden <span class="color-lyellow">(kısayol: <b>Ctrl+G</b>)</span> görüntüleyebilirsin:`,
      },
      activities_14: {
        fr: "L’Ordre réunit des joueurs de toutes les races, factions et serveurs. Les membres d’un même Ordre appartenant à des factions ennemies restent toutefois hostiles les uns envers les autres et peuvent, comme auparavant, se battre dans les zones où les affrontements entre joueurs sont autorisés. Les joueurs membres d’un Ordre accumulent du prestige dans diverses activités, et la quantité de prestige obtenue détermine l’ampleur et la composition des objets disponibles à l’Entrepôt de l’Ordre.",
        de: "Der Orden vereint Spieler aller Völker, Fraktionen und Server. Mitglieder desselben Ordens, die verfeindeten Fraktionen angehören, gelten jedoch weiterhin als feindlich und können wie bisher in Zonen kämpfen, in denen PvP erlaubt ist. Spieler eines Ordens sammeln Prestige in verschiedenen Aktivitäten; von der Menge dieses Prestiges hängen Anzahl und Sortiment der Waren im Ordenslager ab.",
        tr: "Tarikat, tüm ırklardan, fraksiyonlardan ve sunuculardan oyuncuları bir araya getirir. Düşman fraksiyonlara ait aynı Tarikat üyeleri yine de birbirine düşman sayılır ve oyuncular arası savaşın mümkün olduğu bölgelerde eskisi gibi savaşabilir. Tarikata bağlı oyuncular çeşitli etkinliklerde prestij kazanır; kazanılan prestij miktarı Tarikat Deposundaki ürünlerin sayısını ve çeşitliliğini belirler.",
      },
      activities_15: {
        fr: "Les Dons de la source sont des bonus qui augmentent le prestige, les ressources ou l’expérience gagnés par le joueur dans diverses activités du jeu.",
        de: "Die Gaben des Ursprungs sind Boni, die das in verschiedenen Spielaktivitäten erhaltene Prestige, die Ressourcen oder die Erfahrung des Spielers erhöhen.",
        tr: "Kaynak Armağanları, oyuncunun çeşitli oyun etkinliklerinde kazandığı prestiji, kaynakları ya da deneyimi artıran bonuslardır.",
      },
      activities_16: {
        fr: "Chaque jour, tous les membres d’un Ordre disposant d’un rang peuvent voter pour trois Dons. Plus le rang du personnage dans l’Ordre est élevé, plus son vote a de poids. Les trois Dons ayant obtenu le plus de voix s’activent le lendemain et s’appliquent à tous les membres de l’Ordre sans exception.",
        de: "Jeden Tag können alle Ordensmitglieder mit Rang für drei Gaben abstimmen. Je höher der Rang des Charakters im Orden ist, desto größer ist das Gewicht seiner Stimme. Die drei Gaben mit den meisten Stimmen werden am nächsten Tag aktiviert und gelten ausnahmslos für alle Mitglieder des Ordens.",
        tr: "Her gün, rütbesi olan tüm Tarikat üyeleri üç Armağan için oy verebilir. Karakterin Tarikattaki rütbesi ne kadar yüksekse, oyunun ağırlığı da o kadar fazla olur. En çok oyu alan üç Armağan ertesi gün etkinleşir ve Tarikatın tüm üyelerine istisnasız uygulanır.",
      },
      activities_17: {
        fr: `<a href="https://allods.ru/static/ingame/comeback-guide17/activities/orders_blood_trial.html"><b>Épreuve du sang</b></a> est une activité individuelle destinée aux joueurs ayant atteint le niveau maximum. Elle est étroitement liée aux Ordres et au Prestige, car vos résultats dans l’Épreuve du sang déterminent la quantité et la valeur des récompenses disponibles auprès de l’Intendant de l’Ordre.`,
        de: `<a href="https://allods.ru/static/ingame/comeback-guide17/activities/orders_blood_trial.html"><b>Blutprüfung</b></a> ist eine Einzelaktivität für Spieler, die die Höchststufe erreicht haben. Sie ist eng mit den Orden und dem Prestige verknüpft, da deine Ergebnisse in der Blutprüfung Menge und Wert der Belohnungen beim Quartiermeister des Ordens bestimmen.`,
        tr: `<a href="https://allods.ru/static/ingame/comeback-guide17/activities/orders_blood_trial.html"><b>Kan Denemesi</b></a>, maksimum seviyeye ulaşmış oyuncular için tasarlanmış bireysel bir etkinliktir. Tarikatlar ve Prestij ile sıkı sıkıya bağlıdır; çünkü Kan Denemesi’ndeki sonuçların, Tarikat Nâzırından alacağın ödüllerin miktarını ve değerini belirler.`,
      },
      activities_18: {
        fr: "Il est enfin temps de parler des récompenses que vous pouvez obtenir en accumulant du prestige et en participant activement à la vie de votre Ordre.",
        de: "Nun ist es an der Zeit, darüber zu sprechen, welche Belohnungen du erhalten kannst, wenn du Prestige sammelst und aktiv am Leben deines Ordens teilnimmst.",
        tr: "Artık prestij biriktirerek ve Tarikat yaşamına aktif biçimde katılarak hangi ödülleri alabileceğinden söz etmenin zamanı geldi.",
      },
      activities_19: {
        fr: "En plus de pouvoir voter et recevoir des bonus quotidiens, chaque membre de l’Ordre obtient un accès à l’Entrepôt de l’Ordre ainsi qu’à des Titres et des Emblèmes spéciaux. Mais soyez attentif : les marchandises <b>sont renouvelées toutes les deux semaines</b>, n’oubliez pas de refaire vos réserves.",
        de: "Neben der Möglichkeit zu stimmen und tägliche Boni zu erhalten, bekommt jedes Ordensmitglied Zugang zum Ordenslager sowie zu besonderen Titeln und Emblemen. Achte jedoch darauf: Die Waren <b>werden alle zwei Wochen erneuert</b>, also vergiss nicht, deine Vorräte aufzufüllen.",
        tr: "Oy verme ve günlük bonuslar alma imkânının yanında her Tarikat üyesi Tarikat Deposuna ve özel Unvanlar ile Amblemlere erişim kazanır. Ancak dikkatli ol: ürünler <b>iki haftada bir yenilenir</b>, bu yüzden stoklarını tazelemeyi unutma.",
      },
      activities_20: {
        fr: "L’Entrepôt de l’Ordre est un étal spécial contenant des objets utiles que les membres de l’organisation peuvent obtenir gratuitement. Vous pouvez consulter l’assortiment des objets disponibles et récupérer ceux dont vous avez besoin auprès des Intendants de l’Ordre, que l’on trouve à Ammra ou dans l’Académie astrale de votre faction.",
        de: "Das Ordenslager ist ein besonderer Stand mit nützlichen Gegenständen, die Mitglieder der Organisation kostenlos erhalten können. Das verfügbare Sortiment kannst du bei den Quartiermeistern des Ordens einsehen und die benötigten Gegenstände dort abholen. Du findest sie in Ammra oder in der Astralakademie deiner Fraktion.",
        tr: "Tarikat Deposu, örgüt üyelerinin ücretsiz olarak alabileceği faydalı eşyalarla dolu özel bir tezgahtır. Mevcut ürünleri görmek ve ihtiyacın olanları almak için Tarikat Nâzırlarına gidebilirsin. Onları Ammra’da ya da kendi fraksiyonunun Astral Akademisinde bulabilirsin.",
      },
    },
    "equipment.html": {
      title: {
        fr: "Guide Ark : Équipement",
        de: "Ark-Leitfaden: Ausrüstung",
        tr: "Ark Rehberi: Ekipman",
      },
      equipment_01: {
        fr: "Équipement",
        de: "Ausrüstung",
        tr: "Ekipman",
      },
      equipment_02: {
        fr: `Tout guerrier digne de ce nom a besoin d’un bon ensemble d’armure : comment gagner des batailles autrement ? Pour obtenir un équipement de base, nous vous recommandons de partir vers les <a href="https://launcher-update.allods-developers.eu/static/comeback-guide-ark/pages/activities.html"><b>îles astrales</b></a> de la couche actuelle. Cela peut se faire en ouvrant le menu Recherche de groupe ${ICONS.matchMaking} <span class="color-lyellow">(raccourci : <b>Ctrl+M</b>)</span> — onglet <b>« Aventures »</b> — puis en cliquant sur <b>« Rejoindre »</b>. L’équipement obtenu sur les îles peut et doit être amélioré, et nous avons expliqué les méthodes disponibles dans l’article <a href="https://launcher-update.allods-developers.eu/static/comeback-guide-ark/pages/equipment_improvement.html"><b>« Amélioration de l’équipement »</b></a>.`,
        de: `Jeder Krieger, der etwas auf sich hält, braucht ein gutes Rüstungsset: Wie sonst soll man Schlachten gewinnen? Für grundlegende Ausrüstung empfehlen wir dir, zu den <a href="https://launcher-update.allods-developers.eu/static/comeback-guide-ark/pages/activities.html"><b>Astralinseln</b></a> der aktuellen Schicht aufzubrechen. Das geht, indem du das Menü Gruppensuche ${ICONS.matchMaking} <span class="color-lyellow">(Taste: <b>Ctrl+M</b>)</span> öffnest, den Reiter <b>„Abenteuer“</b> auswählst und auf <b>„Beitreten“</b> klickst. Die auf den Inseln erhaltene Ausrüstung kann und sollte verbessert werden; die verfügbaren Methoden haben wir im Artikel <a href="https://launcher-update.allods-developers.eu/static/comeback-guide-ark/pages/equipment_improvement.html"><b>„Ausrüstungsverbesserung“</b></a> beschrieben.`,
        tr: `Kendine saygısı olan her savaşçının iyi bir zırh setine ihtiyacı vardır; aksi halde savaşlar nasıl kazanılabilir? Temel ekipman elde etmek için mevcut katmanın <a href="https://launcher-update.allods-developers.eu/static/comeback-guide-ark/pages/activities.html"><b>astral adalarına</b></a> gitmeni öneririz. Bunu, Grup Arama menüsünü ${ICONS.matchMaking} <span class="color-lyellow">(kısayol: <b>Ctrl+M</b>)</span> açıp <b>“Maceralar”</b> sekmesine giderek ve ardından <b>“Katıl”</b> düğmesine basarak yapabilirsin. Adalarda elde edilen ekipman geliştirilebilir ve geliştirilmelidir; mevcut yöntemleri <a href="https://launcher-update.allods-developers.eu/static/comeback-guide-ark/pages/equipment_improvement.html"><b>“Ekipman Geliştirme”</b></a> makalesinde anlattık.`,
      },
      equipment_03: {
        fr: `Dans notre jeu, l’équipement ne rend pas seulement votre personnage plus élégant : il améliore aussi ses caractéristiques. Pour voir les bonus donnés par chaque pièce d’équipement, ouvrez le menu du personnage ${ICONS.equipment} <span class="color-lyellow">(raccourci : <b>I</b>)</span>, où toute l’armure portée est affichée.`,
        de: `In unserem Spiel macht Ausrüstung deinen Charakter nicht nur deutlich stilvoller, sondern verbessert auch seine Werte. Um die Boni zu sehen, die ein Ausrüstungsteil verleiht, öffne das Charaktermenü ${ICONS.equipment} <span class="color-lyellow">(Taste: <b>I</b>)</span>, in dem deine gesamte angelegte Rüstung angezeigt wird.`,
        tr: `Oyunumuzda ekipman, karakterini sadece daha şık göstermekle kalmaz; aynı zamanda özelliklerini de geliştirir. Bir ekipman parçasının verdiği bonusları görmek için karakter menüsünü ${ICONS.equipment} <span class="color-lyellow">(kısayol: <b>I</b>)</span> aç; burada takılı tüm zırhı görebilirsin.`,
      },
      equipment_04: {
        fr: "Pour voir les caractéristiques de n’importe quelle pièce, il suffit de placer le curseur dessus :",
        de: "Um die Eigenschaften eines beliebigen Teils zu sehen, musst du lediglich den Mauszeiger darüber halten:",
        tr: "Herhangi bir parçanın özelliklerini görmek için imleci onun üzerine getirmen yeterlidir:",
      },
      equipment_05: {
        fr: `Si vous souhaitez modifier certaines caractéristiques, pas de problème ! Vous pouvez toujours utiliser des Insignes de défense ${ICONS.insigniaDefense} ou d’attaque ${ICONS.insigniaAttack}, qui se trouvent dans votre sac, dans la section <b>« Objets »</b> ${ICONS.bagThings} :`,
        de: `Wenn du bestimmte Werte ändern möchtest, ist das kein Problem! Du kannst jederzeit Verteidigungsinsignien ${ICONS.insigniaDefense} oder Angriffsinsignien ${ICONS.insigniaAttack} verwenden, die sich in deiner Tasche im Bereich <b>„Gegenstände“</b> ${ICONS.bagThings} befinden:`,
        tr: `Bazı özellikleri değiştirmek istiyorsan sorun değil! Çantandaki <b>“Eşyalar”</b> bölümünde bulunan Savunma Nişanlarını ${ICONS.insigniaDefense} ya da Saldırı Nişanlarını ${ICONS.insigniaAttack} ${ICONS.bagThings} her zaman kullanabilirsin:`,
      },
      equipment_06: {
        fr: "Ils peuvent remplacer les caractéristiques défensives ou offensives de la pièce d’équipement choisie par la suivante disponible, indiquée en vert dans la description.",
        de: "Sie können die Verteidigungs- oder Angriffswerte des von dir gewählten Ausrüstungsteils durch den jeweils nächsten verfügbaren Wert ersetzen, der in der Beschreibung grün markiert ist.",
        tr: "Bunlar, seçtiğin ekipman parçasının savunma veya saldırı özelliklerini açıklamada yeşil renkle belirtilen bir sonraki uygun değerle değiştirebilir.",
      },
      equipment_07: {
        fr: "Vous pouvez expérimenter avec les caractéristiques, mais gardez à l’esprit que les insignes sont consommés à l’usage et qu’il faut donc les employer avec discernement.",
        de: "Du kannst mit den Werten experimentieren, solltest aber bedenken, dass Insignien beim Einsatz verbraucht werden und daher mit Bedacht verwendet werden sollten.",
        tr: "Özelliklerle deney yapabilirsin, ancak nişanların kullanımda harcandığını ve bu yüzden akıllıca kullanılmaları gerektiğini unutma.",
      },
      equipment_08: {
        fr: "Si vous avez besoin de nouvelles insignes, vous pourrez les obtenir comme récompense de certaines activités du jeu, par exemple les Distorsions, ou les acheter auprès de marchands situés dans les zones pour joueurs de haut niveau, comme Evgeny Loïkov dans le Royaume des éléments.",
        de: "Wenn du neue Insignien brauchst, kannst du sie als Belohnung für bestimmte Spielaktivitäten erhalten, zum Beispiel Verzerrungen, oder sie bei Händlern in Gebieten für hochstufige Spieler kaufen, etwa bei Jewgeni Loikow im Reich der Elemente.",
        tr: "Yeni nişanlara ihtiyacın olursa onları bazı oyun etkinliklerinden, örneğin Bozulmalardan ödül olarak alabilir ya da yüksek seviye oyuncu bölgelerindeki tüccarlardan satın alabilirsin; örneğin Elementler Krallığı’ndaki Evgeny Loykov’dan.",
      },
      equipment_09: {
        fr: `Si vous avez besoin d’aide pour choisir les caractéristiques nécessaires, vous pouvez consulter la section <a href="https://launcher-update.allods-developers.eu/static/comeback-guide-ark/pages/stats.html"><b>« Caractéristiques »</b></a> de notre petit guide, ou visiter la section <a href="https://launcher-update.allods-developers.eu/static/comeback-guide-ark/pages/library.html"><b>« Bibliothèque »</b></a>, qui vous indiquera où trouver des informations détaillées sur notre site.`,
        de: `Wenn du Hilfe bei der Auswahl der benötigten Werte brauchst, kannst du den Abschnitt <a href="https://launcher-update.allods-developers.eu/static/comeback-guide-ark/pages/stats.html"><b>„Werte“</b></a> in unserem kleinen Leitfaden ansehen oder den Bereich <a href="https://launcher-update.allods-developers.eu/static/comeback-guide-ark/pages/library.html"><b>„Bibliothek“</b></a> besuchen, der dir zeigt, wo du auf unserer Website ausführliche Informationen findest.`,
        tr: `Gerekli özellikleri seçerken yardıma ihtiyaç duyarsan rehberimizdeki <a href="https://launcher-update.allods-developers.eu/static/comeback-guide-ark/pages/stats.html"><b>“Özellikler”</b></a> bölümüne bakabilir ya da sitemizde ayrıntılı bilgiyi nerede bulabileceğini gösteren <a href="https://launcher-update.allods-developers.eu/static/comeback-guide-ark/pages/library.html"><b>“Kütüphane”</b></a> bölümünü ziyaret edebilirsin.`,
      },
    },
    "stats.html": {
      title: {
        fr: "Guide Ark : Caractéristiques",
        de: "Ark-Leitfaden: Werte",
        tr: "Ark Rehberi: Özellikler",
      },
      stats_01: {
        fr: "Caractéristiques",
        de: "Werte",
        tr: "Özellikler",
      },
      stats_02: {
        fr: `Les caractéristiques du personnage constituent sa puissance en jeu. Plus votre équipement est bon, plus les valeurs de vos caractéristiques sont élevées, et plus vous avez de caractéristiques, plus vous êtes puissant !<br/>Vous pouvez ouvrir le menu des caractéristiques depuis le menu du personnage ${ICONS.equipment} <span class="color-lyellow">(raccourci : <b>I</b>)</span>.`,
        de: `Die Werte des Charakters bilden seine Spielstärke. Je besser deine Ausrüstung ist, desto höher sind deine Werte, und je mehr Werte du hast, desto stärker bist du!<br/>Du kannst das Wertemenü über das Charaktermenü ${ICONS.equipment} <span class="color-lyellow">(Taste: <b>I</b>)</span> öffnen.`,
        tr: `Karakter özellikleri onun oyun içi gücünü oluşturur. Ekipmanın ne kadar iyiyse özellik değerlerin o kadar yüksek olur ve özelliklerin arttıkça daha da güçlenirsin!<br/>Özellikler menüsüne karakter menüsünden ${ICONS.equipment} <span class="color-lyellow">(kısayol: <b>I</b>)</span> ulaşabilirsin.`,
      },
      stats_03: {
        fr: "Les <b>caractéristiques les plus importantes</b> sont la <b>Puissance</b>, principal multiplicateur des dégâts infligés, et l’<b>Endurance</b>, qui augmente votre total de points de vie. Elles ne progressent qu’avec l’amélioration de l’équipement et la montée en niveau du personnage, et il est impossible d’utiliser des Insignes d’attaque ou de défense sur elles.",
        de: "Die <b>wichtigsten Werte</b> sind <b>Macht</b>, der Hauptmultiplikator für verursachten Schaden, und <b>Ausdauer</b>, die die Menge deiner Lebenspunkte erhöht. Sie steigen nur durch das Verbessern der Ausrüstung und das Erhöhen der Charakterstufe, und Angriffs- oder Verteidigungsinsignien können auf sie nicht angewendet werden.",
        tr: `<b>En önemli özellikler</b> <b>Kudret</b> ve <b>Dayanıklılıktır</b>. Kudret verilen hasarın ana çarpanıdır; Dayanıklılık ise karakterinin can miktarını artırır. Bunlar yalnızca ekipman geliştirerek ve karakter seviyesini yükselterek artar; Saldırı veya Savunma Nişanları bunlar üzerinde kullanılamaz.`,
      },
      stats_04: {
        fr: `Les autres caractéristiques se répartissent en offensives et défensives, les principales étant marquées d’une étoile dorée. Leur quantité globale augmente elle aussi avec l’amélioration de l’équipement et avec l’usage d’objets spéciaux, comme la nourriture ou les potions. La quantité de chaque catégorie peut être modifiée à l’aide des Insignes d’attaque et de défense. Nous avons expliqué l’utilisation des Insignes dans l’article consacré à <a href="https://launcher-update.allods-developers.eu/static/comeback-guide-ark/pages/equipment.html"><b>l’équipement</b></a>.`,
        de: `Die übrigen Werte werden in offensive und defensive unterteilt; die wichtigsten sind mit einem goldenen Stern markiert. Ihre Gesamtmenge erhöht sich ebenfalls durch die Verbesserung der Ausrüstung und durch den Einsatz besonderer Gegenstände, etwa Nahrung oder Tränke. Die Menge in jeder Kategorie kann mit Angriffs- und Verteidigungsinsignien verändert werden. Die Nutzung der Insignien haben wir im Artikel über <a href="https://launcher-update.allods-developers.eu/static/comeback-guide-ark/pages/equipment.html"><b>Ausrüstung</b></a> erklärt.`,
        tr: `Diğer özellikler saldırı ve savunma olarak ayrılır; ana olanlar altın bir yıldızla işaretlenir. Bunların toplam miktarı da ekipman geliştirme ve yiyecekler ya da iksirler gibi özel eşyaların kullanımıyla artar. Her kategorideki miktar, Saldırı ve Savunma Nişanları yardımıyla değiştirilebilir. Nişanların kullanımıyla ilgili ayrıntıları <a href="https://launcher-update.allods-developers.eu/static/comeback-guide-ark/pages/equipment.html"><b>ekipman</b></a> hakkındaki makalede anlattık.`,
      },
      stats_05: {
        fr: `Lorsque vous jouez dans l’<a href="https://launcher-update.allods-developers.eu/static/comeback-guide-ark/pages/aspects.html"><b>aspect d’attaque</b></a>, les principales caractéristiques offensives sont la Résolution, la Maîtrise et la Cruauté, tandis que les principales caractéristiques défensives sont la Fermeté et la Soif de sang. En utilisant les insignes, veillez à ce que la Résolution soit supérieure à la Maîtrise et à la Cruauté, et que la Fermeté soit supérieure à la Soif de sang.`,
        de: `Wenn du im <a href="https://launcher-update.allods-developers.eu/static/comeback-guide-ark/pages/aspects.html"><b>Angriffsaspekt</b></a> spielst, sind die wichtigsten Angriffswerte Entschlossenheit, Meisterschaft und Gnadenlosigkeit, während die wichtigsten Verteidigungswerte Standhaftigkeit und Blutgier sind. Achte bei der Verwendung von Insignien darauf, dass Entschlossenheit höher ist als Meisterschaft und Gnadenlosigkeit und Standhaftigkeit höher als Blutgier.`,
        tr: `<a href="https://launcher-update.allods-developers.eu/static/comeback-guide-ark/pages/aspects.html"><b>Saldırı aspektinde</b></a> oynarken başlıca saldırı özellikleri Kararlılık, Ustalık ve Acımasızlık; başlıca savunma özellikleri ise Metanet ve Kana Susamışlıktır. Nişanları kullanırken Kararlılığın Ustalık ve Acımasızlıktan, Metanetin ise Kana Susamışlıktan daha yüksek olmasına dikkat et.`,
      },
      stats_06: {
        fr: `Le jeu propose aussi des caractéristiques secondaires, telles que la Domination, la Chance, la Vitalité, la Prudence et d’autres encore. Elles servent à accroître l’efficacité de votre classe dans l’aspect d’attaque ou lors du choix d’autres aspects, comme la Défense, le Soin ou le Soutien. Les expériences avec ces caractéristiques peuvent être très utiles, mais aussi réduire votre efficacité au combat. Pour des résultats plus avancés, vous pouvez consulter la section Guides dans la <a href="https://launcher-update.allods-developers.eu/static/comeback-guide-ark/pages/library.html"><b>bibliothèque</b></a>.`,
        de: `Im Spiel gibt es außerdem sekundäre Werte wie Dominanz, Glück, Zähigkeit, Vorsicht und weitere. Sie werden benötigt, um die Effektivität deiner Klasse im Angriffsaspekt zu erhöhen oder andere Aspekte wie Verteidigung, Heilung und Unterstützung zu spielen. Experimente mit diesen Werten können sehr nützlich sein, aber auch die Kampfeffektivität senken. Für weiterführende Ergebnisse kannst du den Leitfadenbereich in der <a href="https://launcher-update.allods-developers.eu/static/comeback-guide-ark/pages/library.html"><b>Bibliothek</b></a> konsultieren.`,
        tr: `Oyunda ayrıca Hâkimiyet, Şans, Canlılık, Tedbir ve benzeri ikincil özellikler de bulunur. Bunlar, saldırı aspektinde sınıfının etkinliğini artırmak ya da Savunma, İyileştirme ve Destek gibi başka aspektleri seçtiğinde verimini güçlendirmek için gerekir. Bu özelliklerle yapılan deneyler son derece faydalı olabileceği gibi savaş etkinliğini de düşürebilir. Daha gelişmiş sonuçlar için <a href="https://launcher-update.allods-developers.eu/static/comeback-guide-ark/pages/library.html"><b>kütüphanedeki</b></a> rehberler bölümüne göz atabilirsin.`,
      },
    },
    "equipment_improvement.html": {
      title: {
        fr: "Guide Ark : Amélioration De L’équipement",
        de: "Ark-Leitfaden: Ausrüstungsverbesserung",
        tr: "Ark Rehberi: Ekipman Geliştirme",
      },
      equipment_improvement_01: {
        fr: "Amélioration de l’équipement",
        de: "Ausrüstungsverbesserung",
        tr: "Ekipman Geliştirme",
      },
      equipment_improvement_02: {
        fr: "Un équipement actuel et pertinent est une question essentielle pour tout joueur actif, car plus l’équipement est bon, plus la puissance en jeu de votre personnage est élevée.",
        de: "Aktuelle Ausrüstung ist für jeden aktiven Spieler ein wichtiges Thema, denn je besser die Ausrüstung, desto höher ist die Spielstärke deines Charakters.",
        tr: "Güncel ekipman her aktif oyuncu için önemli bir konudur; çünkü ekipman ne kadar iyiyse karakterinin oyun içi gücü de o kadar yüksek olur.",
      },
      equipment_improvement_03: {
        fr: "L’équipement de base peut être obtenu sur les îles astrales de la couche en cours, acheté à l’hôtel des ventes ou acquis auprès d’autres joueurs. Chaque pièce d’équipement peut voir son efficacité, sa qualité et son niveau augmentés.",
        de: "Grundausrüstung kann auf den Astralinseln der aktuellen Schicht erbeutet, im Auktionshaus gekauft oder von anderen Spielern erworben werden. Bei jedem Ausrüstungsstück lassen sich Effizienz, Qualität und Stufe erhöhen.",
        tr: "Temel ekipman mevcut katmanın Astral adalarında elde edilebilir ya da müzayede evinden veya diğer oyunculardan satın alınabilir. Her ekipman parçasında verimlilik, kalite ve seviye artırılabilir.",
      },
      equipment_improvement_04: {
        fr: "Attention : l’amélioration de l’équipement obtenu sur Kvator et auprès de Naia Vikhrevaya est limitée. Pour obtenir un équipement pouvant être amélioré jusqu’aux valeurs maximales, nous vous recommandons d’utiliser les méthodes mentionnées ci-dessus.",
        de: "Achtung: Die Verbesserung von Ausrüstung, die auf Kvator oder von Naia Vikhrevaya erhalten wurde, unterliegt Einschränkungen. Um Ausrüstung zu erhalten, die bis zu den Maximalwerten verbessert werden kann, empfehlen wir die oben genannten Methoden.",
        tr: "Dikkat: Kvator’dan veya Naia Vikhrevaya’dan elde edilen ekipmanın geliştirilmesi sınırlıdır. Maksimum değerlere kadar geliştirilebilen ekipman almak için yukarıda belirtilen yöntemleri kullanmanı öneririz.",
      },
      equipment_improvement_05: {
        fr: "Au début, vous recevrez un équipement de qualité Convenable. Pour améliorer votre équipement, il faut vous rendre à l’Enclume dans les capitales des factions ou à l’Académie astrale.",
        de: "Zu Beginn erhältst du Ausrüstung von solider Qualität. Um sie zu verbessern, musst du den Amboss in den Fraktionshauptstädten oder in der Astralakademie aufsuchen.",
        tr: "Başlangıçta Sağlam kalitede ekipman alırsın. Ekipmanını geliştirmek için fraksiyon başkentlerindeki ya da Astral Akademisindeki Örs’e gitmen gerekir.",
      },
      equipment_improvement_06: {
        fr: "Pour améliorer l’équipement, il existe des recettes nécessitant divers composants, que l’on peut obtenir dans les activités de notre jeu.",
        de: "Für die Verbesserung der Ausrüstung gibt es Rezepte, die verschiedene Bestandteile benötigen. Diese lassen sich in den Aktivitäten unseres Spiels erhalten.",
        tr: "Ekipmanı geliştirmek için oyundaki etkinliklerden elde edilebilen çeşitli bileşenler gerektiren tarifler bulunur.",
      },
      equipment_improvement_07: {
        fr: "En plaçant le curseur sur chaque ressource, vous pourrez voir où elle peut être obtenue.",
        de: "Wenn du den Mauszeiger auf eine Ressource hältst, siehst du, wo sie erhalten werden kann.",
        tr: "Her kaynağın üzerine geldiğinde onun nereden elde edilebileceğini görebilirsin.",
      },
      equipment_improvement_08: {
        fr: "L’amélioration de l’efficacité des objets s’effectue en utilisant des Insignes du héros sur la pièce d’équipement. L’efficacité maximale peut atteindre 115 %, et l’efficacité offensive comme défensive augmente en même temps. Les Insignes du héros sont créés via une recette spéciale sur l’Enclume des artefacts, et la ressource principale nécessaire est le Signe d’insigne du héros. L’image ci-dessous montre où obtenir cette ressource.",
        de: "Die Verbesserung der Effizienz von Gegenständen erfolgt durch die Verwendung von Heldeninsignien auf dem Ausrüstungsteil. Die maximale Effizienz kann 115 % betragen, wobei Angriffs- und Verteidigungseffizienz gleichzeitig steigen. Heldeninsignien werden nach einem bestimmten Rezept auf dem Artefaktamboss hergestellt; die wichtigste Ressource dafür ist das Zeichen der Heldeninsignie. Auf dem Bild unten siehst du, wo diese Ressource zu bekommen ist.",
        tr: "Eşya verimliliği, ekipman parçası üzerinde Kahraman Nişanları kullanılarak artırılır. Azami verimlilik %115’e ulaşabilir ve hem saldırı hem savunma verimliliği aynı anda yükselir. Kahraman Nişanları, Eserler Örsü’nde belirli bir tarifle üretilir; ana kaynak ise Kahraman Nişanı İşaretidir. Aşağıdaki görselde bu kaynağın nereden elde edilebileceğini görebilirsin.",
      },
      equipment_improvement_09: {
        fr: "La qualité d’une pièce d’équipement s’améliore à l’aide d’un Parchemin d’enchantement. Il est possible d’améliorer progressivement un objet de la qualité Convenable à Remarquable, Rare, puis Légendaire.",
        de: "Die Qualität eines Ausrüstungsteils wird mithilfe einer Verzauberungsschriftrolle verbessert. Ein Gegenstand kann schrittweise von Solide zu Bemerkenswert, Selten und schließlich Legendär aufgewertet werden.",
        tr: "Bir ekipman parçasının kalitesi Büyü Parşömeni yardımıyla artırılır. Bir eşyanın kalitesi sırasıyla Sağlam, Olağanüstü, Nadir ve Efsanevi olarak yükseltilebilir.",
      },
      equipment_improvement_10: {
        fr: `Si vous avez besoin d’aide pour perfectionner votre équipement, vous pouvez visiter la section <a href="https://launcher-update.allods-developers.eu/static/comeback-guide-ark/pages/library.html"><b>« Bibliothèque »</b></a>, qui vous indiquera où trouver des informations détaillées sur notre site.`,
        de: `Wenn du Hilfe bei der Perfektionierung deiner Ausrüstung brauchst, kannst du den Bereich <a href="https://launcher-update.allods-developers.eu/static/comeback-guide-ark/pages/library.html"><b>„Bibliothek“</b></a> besuchen, der dir zeigt, wo du auf unserer Website ausführliche Informationen findest.`,
        tr: `Ekipmanını geliştirme konusunda yardıma ihtiyaç duyarsan sitemizde ayrıntılı bilgiyi nerede bulabileceğini gösteren <a href="https://launcher-update.allods-developers.eu/static/comeback-guide-ark/pages/library.html"><b>“Kütüphane”</b></a> bölümünü ziyaret edebilirsin.`,
      },
    },
    "seasons_layers.html": {
      title: {
        fr: "Guide Ark : Saisons Et Couches",
        de: "Ark-Leitfaden: Saisons Und Schichten",
        tr: "Ark Rehberi: Sezonlar Ve Katmanlar",
      },
      seasons_layers_01: {
        fr: "Saisons et couches",
        de: "Saisons und Schichten",
        tr: "Sezonlar ve Katmanlar",
      },
      seasons_layers_02: {
        fr: "Dans Allods Online, il existe une grande saison principale ainsi que des mini-saisons, également appelées couches astrales.",
        de: "In Allods Online gibt es eine große Hauptsaison sowie Mini-Saisons, die auch Astralschichten genannt werden.",
        tr: "Allods Online’da büyük bir ana sezon ve ayrıca astral katmanlar olarak da adlandırılan mini sezonlar bulunur.",
      },
      seasons_layers_03: {
        fr: "Le jeu compte cinq mini-saisons : Émeraude, Azur, Pourpre, Ambre et Perdue. Elles durent toutes en moyenne 10 semaines, à l’exception de la Perdue, qui dure 11 semaines.",
        de: "Es gibt fünf Mini-Saisons im Spiel: Smaragd, Azur, Purpur, Bernstein und Verloren. Sie dauern im Durchschnitt jeweils 10 Wochen, mit Ausnahme der Verlorenen, die 11 Wochen dauert.",
        tr: "Oyunda beş mini sezon vardır: Zümrüt, Gök, Mor, Kehribar ve Kayıp. Kayıp sezonu hariç hepsi ortalama 10 hafta sürer; Kayıp sezonu ise 11 hafta devam eder.",
      },
      seasons_layers_04: {
        fr: `Pour savoir quelle couche est active actuellement, ouvrez le menu Recherche de groupe ${ICONS.matchMaking} <span class="color-lyellow">(raccourci : <b>Ctrl+M</b>)</span> — onglet <b>« Aventures »</b>. Vous pouvez également apprendre le changement de mini-saison via les actualités.`,
        de: `Um festzustellen, welche Schicht gerade aktiv ist, öffne das Menü Gruppensuche ${ICONS.matchMaking} <span class="color-lyellow">(Taste: <b>Ctrl+M</b>)</span> und den Reiter <b>„Abenteuer“</b>. Über den Wechsel der Mini-Saison kannst du dich außerdem in den Nachrichten informieren.`,
        tr: `Şu anda hangi katmanın etkin olduğunu görmek için Grup Arama menüsünü ${ICONS.matchMaking} <span class="color-lyellow">(kısayol: <b>Ctrl+M</b>)</span> açıp <b>“Maceralar”</b> sekmesine git. Mini sezon değişikliklerini haberlerden de takip edebilirsin.`,
      },
      seasons_layers_05: {
        fr: "Certains composants nécessaires à l’amélioration de l’équipement ne sont disponibles que dans la couche astrale actuelle et ne pourront plus être utilisés ensuite. Regardez donc attentivement ce que vous souhaitez acheter à l’hôtel des ventes. Les pièces d’équipement elles-mêmes restent toutefois avec vous pour toujours ; il suffit simplement d’utiliser un Parchemin de renforcement lors du passage d’une couche à l’autre.",
        de: "Einige Komponenten, die zur Verbesserung der Ausrüstung nötig sind, sind nur innerhalb der aktuellen Astralschicht verfügbar und können später nicht mehr verwendet werden. Achte daher genau darauf, was du im Auktionshaus kaufen möchtest. Die Ausrüstungsgegenstände selbst bleiben dir jedoch dauerhaft erhalten; du musst beim Wechsel von einer Schicht zur nächsten lediglich eine Verstärkungsschriftrolle benutzen.",
        tr: "Ekipman geliştirmesi için gereken bazı bileşenler yalnızca mevcut astral katmanda bulunur ve daha sonra kullanılamaz. Bu yüzden müzayede evinde ne satın almak istediğine dikkatle bak. Ancak ekipman parçalarının kendisi seninle kalır; bir katmandan diğerine geçerken yalnızca bir Güçlendirme Parşömeni kullanman gerekir.",
      },
      seasons_layers_06: {
        fr: "<b>La saison principale dure 52 semaines</b> et, lors de l’installation d’une grande extension, <b>une partie des valeurs</b> du personnage <b>est réinitialisée</b>, ce dont nous <b>prévenons toujours à l’avance</b>.",
        de: "<b>Die Hauptsaison dauert 52 Wochen</b>, und mit der Veröffentlichung einer großen Erweiterung <b>wird ein Teil der Werte</b> des Charakters <b>zurückgesetzt</b>, worauf wir <b>im Voraus hinweisen</b>.",
        tr: "<b>Ana sezon 52 hafta sürer</b> ve büyük bir ek paket yüklendiğinde karakterin <b>bazı değerleri</b> <b>sıfırlanır</b>; biz de bunu <b>önceden duyururuz</b>.",
      },
    },
    "dragon_tears.html": {
      title: {
        fr: "Guide Ark : Larmes De Dragon",
        de: "Ark-Leitfaden: Drachentränen",
        tr: "Ark Rehberi: Ejderha Gözyaşları",
      },
      dragon_tears_01: {
        fr: "Larmes de dragon",
        de: "Drachentränen",
        tr: "Ejderha Gözyaşları",
      },
      dragon_tears_02: {
        fr: "Chaque classe dispose de deux capacités uniques qui deviennent disponibles au niveau 52. Pour être activées, elles n’utilisent pas la ressource de classe, mais l’objet « Larmes de dragon ». Ces compétences sont très utiles et peuvent devenir l’un des facteurs décisifs d’un combat lorsqu’elles sont utilisées correctement.",
        de: "Jede Klasse verfügt über zwei einzigartige Fähigkeiten, die auf Stufe 52 verfügbar werden. Für ihre Aktivierung verbrauchen sie keine Klassenressource, sondern den Gegenstand „Drachentränen“. Diese Fähigkeiten sind sehr nützlich und können bei richtiger Anwendung zu einem entscheidenden Faktor im Kampf werden.",
        tr: "Her sınıf, 52. seviyede açılan iki benzersiz yeteneğe sahiptir. Bu yetenekler etkinleşmek için sınıf kaynağını değil, “Ejderha Gözyaşları” adlı eşyayı kullanır ve tüketir. Doğru kullanıldıklarında bu beceriler çok faydalıdır ve savaşta belirleyici etkenlerden biri olabilir.",
      },
      dragon_tears_03: {
        fr: "En plaçant le curseur sur la capacité correspondante, vous verrez à la fin de la description l’information indiquant que les dégâts ou la durée augmentent lorsque des larmes de meilleure qualité sont utilisées.",
        de: "Wenn du den Mauszeiger auf die entsprechende Fähigkeit hältst, kannst du am Ende der Beschreibung lesen, dass Schaden oder Dauer bei der Verwendung höherwertiger Tränen erhöht werden.",
        tr: "İlgili yeteneğin üzerine geldiğinde açıklamanın sonunda, daha yüksek kaliteli gözyaşları kullanıldığında hasarın ya da sürenin arttığını belirten bilgiyi okuyabilirsin.",
      },
      dragon_tears_04: {
        fr: `Au début du jeu, vous n’aurez accès qu’aux larmes consommables du rang initial, à savoir les Larmes de dragon troubles ${ICONS.dragonTearMuddy}, vendues par Mila Mechtcherskaïa à Novograd et Yulia Dobrynina à Nezebgrad.`,
        de: `Zu Beginn des Spiels stehen dir nur die verbrauchbaren Tränen des Anfangsrangs zur Verfügung, nämlich Trübe Drachentränen ${ICONS.dragonTearMuddy}, die bei Mila Meschtscherskaja in Novograd oder Julia Dobrynina in Nezebgrad gekauft werden können.`,
        tr: `Oyunun başında yalnızca başlangıç derecesindeki tüketilebilir gözyaşlarına erişebilirsin; yani Novograd’daki Mila Meshcherskaya ya da Nezebgrad’daki Yulia Dobrynina tarafından satılan Bulanık Ejderha Gözyaşlarına ${ICONS.dragonTearMuddy}.`,
      },
      dragon_tears_05: {
        fr: `Une fois la réputation de confiance atteinte auprès de <b>l’Ordre de la Larme</b>, des Larmes de dragon transparentes ${ICONS.dragonTearClear} consommables apparaîtront en vente. Et si vous acceptez la quête « De quoi pleurent les dragons ? » puis accomplissez quotidiennement sa suite, vous pourrez finalement obtenir une Larme de dragon figée ${ICONS.dragonTearFrozen}, qui ne sera pas consommée à l’usage. En accomplissant les quêtes quotidiennes, vous recevrez aussi des Larmes de dragon pures ${ICONS.dragonTearPure} consommables.`,
        de: `Sobald du bei <b>dem Orden der Träne</b> eine vertrauensvolle Reputation erreicht hast, werden verbrauchbare Durchsichtige Drachentränen ${ICONS.dragonTearClear} zum Verkauf angeboten. Wenn du außerdem die Quest „Worüber weinen Drachen?“ annimmst und ihre täglichen Aufgaben der Reihe nach erfüllst, kannst du schließlich eine Erstarrte Drachenträne ${ICONS.dragonTearFrozen} erhalten, die beim Einsatz nicht verbraucht wird. Für das Abschließen der täglichen Quests erhältst du auch verbrauchbare Reine Drachentränen ${ICONS.dragonTearPure}.`,
        tr: `Gözyaşı Tarikatı ile güvenilir itibar seviyesine ulaştığında tüketilebilir Şeffaf Ejderha Gözyaşları ${ICONS.dragonTearClear} satışa çıkar. Ayrıca “Ejderhalar Ne İçin Ağlar?” görevini alıp günlük görevlerini sırayla tamamlarsan sonunda kullanımda harcanmayan Donmuş Ejderha Gözyaşı ${ICONS.dragonTearFrozen} elde edebilirsin. Günlük görevleri tamamlayarak tüketilebilir Saf Ejderha Gözyaşları ${ICONS.dragonTearPure} da kazanırsın.`,
      },
      dragon_tears_06: {
        fr: `Si vous possédez n’importe quelle quantité de Larmes de dragon dans votre sac ${ICONS.backpack} <span class="color-lyellow">(raccourci : <b>B</b>)</span>, vous devez les équiper sur votre personnage pour pouvoir activer les capacités correspondantes. Il suffit de cliquer avec le <b>RMB</b> sur l’icône de la larme, et elle sera immédiatement équipée !`,
        de: `Wenn du Drachentränen in irgendeiner Menge in deiner Tasche ${ICONS.backpack} <span class="color-lyellow">(Taste: <b>B</b>)</span> hast, musst du sie deinem Charakter anlegen, um die Fähigkeiten aktivieren zu können. Klicke einfach mit der <b>RMB</b> auf das Symbol der Träne, und sie wird sofort ausgerüstet!`,
        tr: `Çantanda ${ICONS.backpack} <span class="color-lyellow">(kısayol: <b>B</b>)</span> herhangi bir miktarda Ejderha Gözyaşı varsa, bu yetenekleri etkinleştirmek için onları karakterine kuşatman gerekir. Sadece gözyaşı simgesine <b>RMB</b> ile tıkla; anında kuşatılmış olacaktır!`,
      },
      dragon_tears_07: {
        fr: "Il existe dans le jeu des Larmes de dragon de qualité supérieure, et vous découvrirez en jouant où les obtenir.",
        de: "Im Spiel gibt es Drachentränen von höherer Qualität, und im Verlauf des Spiels erfährst du, wo du sie erhalten kannst.",
        tr: "Oyunda daha yüksek kalitede Ejderha Gözyaşları da vardır ve bunları nereden alacağını oyun ilerledikçe öğreneceksin.",
      },
    },
    "class_change.html": {
      title: {
        fr: "Guide Ark : Changement De Classe",
        de: "Ark-Leitfaden: Klassenwechsel",
        tr: "Ark Rehberi: Sınıf Değiştirme",
      },
      class_change_01: {
        fr: "Changement de classe",
        de: "Klassenwechsel",
        tr: "Sınıf Değiştirme",
      },
      class_change_02: {
        fr: "Si, à un moment donné, vous comprenez que la classe choisie ne vous convient pas, ce n’est pas grave ! Pour résoudre ce problème, vous pouvez utiliser des Particules d’âme.",
        de: "Wenn du irgendwann merkst, dass dir die gewählte Klasse nicht liegt, ist das kein Problem! Um dieses Problem zu lösen, kannst du Seelensplitter verwenden.",
        tr: "Bir noktada seçtiğin sınıfın sana uygun olmadığını fark edersen sorun değil! Bu durumu çözmek için Ruh Parçacıklarını kullanabilirsin.",
      },
      class_change_03: {
        fr: `Les Particules sont des fragments spéciaux qui permettent, si vous le souhaitez, de changer la classe du personnage. Un personnage peut en conserver jusqu’à quatre, et vous pouvez voir combien vous en possédez en ouvrant le menu du personnage ${ICONS.equipment} <span class="color-lyellow">(raccourci : <b>I</b>)</span>, puis en choisissant l’onglet <b>« Valeurs »</b> et la section <b>« Changement de classe »</b> :`,
        de: `Splitter sind besondere Partikel, mit denen du bei Bedarf die Klasse deines Charakters wechseln kannst. Ein Charakter kann bis zu vier Splitter aufbewahren; ihre Anzahl kannst du sehen, indem du das Charaktermenü ${ICONS.equipment} <span class="color-lyellow">(Taste: <b>I</b>)</span> öffnest, den Reiter <b>„Wertsachen“</b> auswählst und den Bereich <b>„Klassenwechsel“</b> aufrufst:`,
        tr: `Parçacıklar, istersen karakterinin sınıfını değiştirmeni sağlayan özel parçalardır. Bir karakter en fazla dört Parçacık saklayabilir; sahip olduğun miktarı karakter menüsünü ${ICONS.equipment} <span class="color-lyellow">(kısayol: <b>I</b>)</span> açıp <b>“Değerliler”</b> sekmesini ve <b>“Sınıf Değiştirme”</b> bölümünü seçerek görebilirsin:`,
      },
      class_change_04: {
        fr: `Les Particules sont attribuées automatiquement chaque jeudi. Des Particules supplémentaires peuvent aussi être obtenues en accomplissant les quêtes quotidiennes « Pas un jour sans cadeau ! », consultables dans un menu séparé ${ICONS.loginLottery} <span class="color-lyellow">(raccourci : <b>Alt+L</b>)</span> : une Particule pour sept quêtes terminées.`,
        de: `Splitter werden jeden Donnerstag automatisch gutgeschrieben. Zusätzliche Splitter lassen sich auch durch das Abschließen der täglichen Quests „Kein Tag ohne Geschenk!“ erhalten, die du in einem separaten Menü ${ICONS.loginLottery} <span class="color-lyellow">(Taste: <b>Alt+L</b>)</span> einsehen kannst — ein Splitter für sieben abgeschlossene Quests.`,
        tr: `Parçacıklar her perşembe otomatik olarak verilir. Ayrıca “Hediyesiz Gün Olmaz!” adlı günlük görevleri tamamlayarak da ek Parçacıklar elde edebilirsin. Bu görevler ayrı bir menüde ${ICONS.loginLottery} <span class="color-lyellow">(kısayol: <b>Alt+L</b>)</span> görüntülenebilir; tamamlanan yedi görev için bir Parçacık kazanılır.`,
      },
      class_change_05: {
        fr: `Si vous avez suffisamment de Particules, il faut ouvrir le menu Carrière ${ICONS.career} <span class="color-lyellow"> (raccourci : <b>N</b>)</span> et cliquer sur le petit bouton situé en bas :`,
        de: `Wenn du genügend Splitter hast, musst du das Karrieremenü ${ICONS.career} <span class="color-lyellow"> (Taste: <b>N</b>)</span> öffnen und auf die kleine Schaltfläche unten klicken:`,
        tr: `Yeterli Parçacığın varsa Kariyer menüsünü ${ICONS.career} <span class="color-lyellow"> (kısayol: <b>N</b>)</span> açıp alttaki küçük düğmeye basman gerekir:`,
      },
      class_change_06: {
        fr: "Un menu listant les classes disponibles apparaîtra alors, et vous pourrez choisir celle qui vous convient le mieux ! Après le changement de classe, une Particule disparaîtra et tout l’équipement précieux sera remplacé par un équipement plus approprié.",
        de: "Danach erscheint ein Menü mit der Liste der verfügbaren Klassen, aus denen du diejenige wählen kannst, die dir am besten gefällt! Nach dem Klassenwechsel verschwindet ein Splitter, und die gesamte wertvolle Ausrüstung wird durch passendere ersetzt.",
        tr: "Ardından mevcut sınıfların listelendiği bir menü açılır ve içinden sana en uygun olanı seçebilirsin! Sınıf değişiminden sonra bir Parçacık harcanır ve değerli ekipmanların tamamı daha uygun olanlarla değiştirilir.",
      },
      class_change_07: {
        fr: "Il faut également tenir compte du fait que certaines classes peuvent ne pas convenir à la race choisie et qu’il faudra alors changer de race aussi : par exemple, les Elfes ne peuvent pas être Païens, et il n’existe pas d’Éclaireurs parmi les Zems ressuscités.",
        de: "Außerdem solltest du beachten, dass manche Klassen nicht zu der von dir gewählten Rasse passen und diese dann ebenfalls gewechselt werden muss: Elfen können zum Beispiel keine Heiden sein, und unter den auferstandenen Zems gibt es keine Kundschafter.",
        tr: "Bazı sınıfların seçtiğin ırka uygun olmayabileceğini ve bu durumda ırkını da değiştirmen gerekeceğini unutmamalısın: örneğin Elfler Pagan olamaz ve dirilmiş Zemler arasında İzciler bulunmaz.",
      },
    },
    "map.html": {
      title: {
        fr: "Guide Ark : Carte",
        de: "Ark-Leitfaden: Karte",
        tr: "Ark Rehberi: Harita",
      },
      map_01: {
        fr: "Carte de Novograd",
        de: "Karte von Novograd",
        tr: "Novograd Haritası",
      },
      map_02: {
        fr: "Carte de Novograd",
        de: "Karte von Novograd",
        tr: "Novograd Haritası",
      },
      map_03: {
        fr: "Carte de Nezebgrad",
        de: "Karte von Nezebgrad",
        tr: "Nezebgrad Haritası",
      },
    },
    "library.html": {
      title: {
        fr: "Guide Ark : Bibliothèque",
        de: "Ark-Leitfaden: Bibliothek",
        tr: "Ark Rehberi: Kütüphane",
      },
      library_01: {
        fr: "Bibliothèque",
        de: "Bibliothek",
        tr: "Kütüphane",
      },
      library_02: {
        fr: "Ne vous inquiétez pas si vous n’avez pas trouvé dans nos petites astuces les informations de jeu que vous cherchiez : vous pouvez obtenir des connaissances bien plus détaillées sur le site officiel du jeu.",
        de: "Mach dir keine Sorgen, wenn du in unseren kleinen Hinweisen die gesuchten Informationen zum Spiel nicht gefunden hast: Ausführlicheres Wissen findest du auf der offiziellen Website des Spiels.",
        tr: "Oyuna dair aradığın bilgiyi küçük ipuçlarımız arasında bulamadıysan endişelenme: çok daha ayrıntılı bilgilere oyunun resmi internet sitesinden ulaşabilirsin.",
      },
      library_03: {
        fr: "Pour cela, il faut se rendre sur la page principale du site d’Allods Online, puis cliquer sur la bannière située à droite :",
        de: "Dazu musst du auf die Hauptseite der Allods-Online-Website gehen und anschließend auf das Banner rechts klicken:",
        tr: "Bunu yapmak için önce Allods Online sitesinin ana sayfasına gitmeli, ardından sağ taraftaki afişe tıklamalısın:",
      },
      library_04: {
        fr: "Vous y trouverez tous les détails sur le développement de votre personnage, les activités du jeu, et bien d’autres choses encore !",
        de: "Dort findest du alle Einzelheiten zur Entwicklung deines Charakters, zu Spielaktivitäten und zu vielem mehr!",
        tr: "Orada karakter gelişimi, oyun etkinlikleri ve çok daha fazlası hakkında tüm ayrıntıları bulacaksın!",
      },
    },
    "dragon_form.html": {
      title: {
        fr: "Guide Ark : Forme draconique",
        de: "Ark-Leitfaden: Drachenform",
        tr: "Ark Rehberi: Ejderha Formu",
      },
      dragon_form_01: {
        fr: "Équipement",
        de: "Ausrüstung",
        tr: "Ekipman",
      },
      dragon_form_02: {
        fr: "Forme draconique et pièces d’équipement d’ensemble",
        de: "Drachenform und Set-Ausrüstungsgegenstände",
        tr: "Ejderha Formu ve set ekipman parçaları",
      },
      dragon_form_03: {
        fr: "La Forme draconique est un ensemble d’équipement supplémentaire que l’on peut obtenir contre certaines monnaies ou via certaines activités. Chaque pièce de la Forme draconique augmente les caractéristiques de Puissance et d’Endurance, tout en relevant le niveau global de votre équipement. Outre les pièces ordinaires, il existe des <span class=\"accent-white-bold\">ensembles nommés de Forme draconique</span> : ils améliorent non seulement vos caractéristiques, mais accordent aussi des bonus spéciaux lorsque vous équipez un certain nombre de pièces d’ensemble. Ces ensembles peuvent être combinés entre eux, et un personnage peut réunir jusqu’à 3 ensembles de pièces de Forme draconique, entre lesquels il est possible de basculer librement.",
        de: "Die Drachenform ist ein zusätzlicher Ausrüstungssatz, den man über bestimmte Währungen oder Aktivitäten erhalten kann. Jeder Gegenstand der Drachenform erhöht die Werte Macht und Ausdauer und steigert zugleich die Gesamtstufe deiner Ausrüstung. Neben gewöhnlichen Teilen gibt es besondere <span class=\"accent-white-bold\">benannte Sets der Drachenform</span>: Sie verbessern nicht nur deine Werte, sondern verleihen auch spezielle Boni, wenn du eine bestimmte Anzahl von Setteilen anlegst. Die Sets lassen sich miteinander kombinieren, und ein Charakter kann bis zu 3 Sets aus Teilen der Drachenform sammeln, zwischen denen frei gewechselt werden kann.",
        tr: "Ejderha Formu, belirli para birimleriyle ya da bazı etkinlikler aracılığıyla elde edilebilen ek bir ekipman setidir. Ejderha Formu’nun her parçası Kudret ve Dayanıklılık özelliklerini artırır, ayrıca toplam ekipman seviyeni yükseltir. Sıradan parçaların yanında özel <span class=\"accent-white-bold\">adlı Ejderha Formu setleri</span> de bulunur: bunlar yalnızca özelliklerini geliştirmekle kalmaz, belirli sayıda set parçası kuşandığında özel bonuslar da verir. Setler birbiriyle birleştirilebilir ve tek bir karakter, aralarında serbestçe geçiş yapabileceği en fazla 3 Ejderha Formu seti toplayabilir.",
      },
      dragon_form_04: {
        fr: "Différentes pièces de l’équipement de base de la Forme draconique peuvent être achetées auprès d’Erfar Krasnobay, obtenues en vainquant de puissants ennemis dans l’Observatoire en difficulté normale ou élevée, ou achetées contre des marques de hauts faits auprès des vivandiers des soldats de fortune. Les reliques draconiques de niveau supérieur peuvent être obtenues dans l’aventure de groupe actuelle en triomphant de puissants adversaires. Elles peuvent aussi être acquises contre une monnaie spéciale obtenue lors des victoires en duels 3c3 et 6c6.",
        de: "Verschiedene Teile der grundlegenden Drachenform-Ausrüstung können bei Erfar Krasnobay gekauft, durch Siege über mächtige Gegner in der Observatorium-Instanz auf normalem oder hohem Schwierigkeitsgrad erhalten oder gegen Erfolgsmarken bei den Marketendern der Glückssoldaten erworben werden. Drachenreliquien höherer Stufe lassen sich in der aktuellen Gruppenabenteuer-Aktivität durch Siege über mächtige Gegner erbeuten. Außerdem können sie für eine spezielle Währung erhalten werden, die man durch Siege in 3-gegen-3- und 6-gegen-6-Duellen bekommt.",
        tr: "Temel Ejderha Formu ekipmanının çeşitli parçaları Erfar Krasnobay’dan satın alınabilir, Gözlemevi’ni normal ya da yüksek zorlukta tamamlarken güçlü düşmanları yenerek elde edilebilir veya talih askerlerinin iaşe satıcılarından başarı nişanları karşılığında alınabilir. Daha yüksek seviyeli ejderha kalıntıları, güncel grup macerasında güçlü rakipleri yenerek kazanılabilir. Ayrıca 3’e 3 ve 6’ya 6 düellolardaki zaferlerle elde edilen özel bir para birimi karşılığında da alınabilir.",
      },
      dragon_form_05: {
        fr: "Les pièces d’ensemble, quant à elles, peuvent être obtenues avec une certaine probabilité lors des îles astrales et des aventures héroïques, à l’achat de lots spéciaux auprès des marchands, ainsi qu’en accomplissant des aventures de groupe en difficulté élevée. Les joueurs peuvent en outre changer l’appartenance d’un ensemble, ou transformer une pièce de base de la Forme draconique en pièce d’ensemble à l’aide de Sceaux spéciaux, qui peuvent parfois tomber à la place d’une pièce d’ensemble.",
        de: "Setgegenstände können mit einer gewissen Wahrscheinlichkeit auf Astralinseln und in heroischen Abenteuern, beim Kauf spezieller Pakete bei Händlern sowie in Gruppenabenteuern auf hohem Schwierigkeitsgrad erhalten werden. Außerdem können Spieler die Zugehörigkeit eines Ausrüstungssets ändern oder ein Basisteil der Drachenform mithilfe besonderer Siegel in ein Setteil verwandeln; diese können mit einer gewissen Chance anstelle eines Setgegenstands fallen gelassen werden.",
        tr: "Set parçaları ise belirli bir olasılıkla astral adalarda ve kahramanlık maceralarında, tüccarlardan özel paketler satın alırken ya da yüksek zorluktaki grup maceralarını tamamlarken elde edilebilir. Bunun yanında oyuncular, özel Mühürler yardımıyla bir ekipman setinin aidiyetini değiştirebilir veya temel bir Ejderha Formu parçasını set parçasına dönüştürebilir; bu mühürler bazen set parçası yerine düşebilir.",
      },
      dragon_form_06: {
        fr: "Le jeu propose également un guide des ensembles de reliques draconiques. Il peut être ouvert à l’aide du bouton correspondant dans l’angle supérieur gauche de la fenêtre du personnage <span class=\"accent-white-bold\">(F12)</span>. Vous y découvrirez quels ensembles existent dans le jeu, leurs particularités et où obtenir précisément un ensemble donné.",
        de: "Im Spiel gibt es außerdem ein Nachschlagewerk zu den Sets der Drachenreliquien. Es lässt sich über die entsprechende Schaltfläche in der oberen linken Ecke des Charakterfensters <span class=\"accent-white-bold\">(F12)</span> öffnen. Dort erfährst du, welche Sets es im Spiel gibt, worin ihre Besonderheiten bestehen und wo du ein bestimmtes Set genau erhalten kannst.",
        tr: "Oyunda ayrıca Ejderha Kalıntısı setleri için bir rehber bulunur. Bu rehber, karakter penceresinin sol üst köşesindeki ilgili düğme üzerinden <span class=\"accent-white-bold\">(F12)</span> açılabilir. Orada oyunda hangi setlerin bulunduğunu, özelliklerini ve belirli bir setin tam olarak nereden elde edileceğini öğrenebilirsin.",
      },
      dragon_form_07: {
        fr: "La Forme draconique de base est remplacée plusieurs fois au cours de la saison. En revanche, il n’est pas nécessaire de changer ni de jeter les pièces d’ensemble : il suffit d’actualiser leurs caractéristiques à l’aide des Insignes draconiques, un objet spécial servant à améliorer les éléments de la Forme draconique.",
        de: "Die grundlegende Drachenform wird im Verlauf einer Saison mehrmals ausgetauscht. Setgegenstände müssen jedoch weder ersetzt noch weggeworfen werden: Es genügt, ihre Werte mithilfe von Dracheninsignien zu aktualisieren, einem besonderen Gegenstand zur Verbesserung von Elementen der Drachenform.",
        tr: "Temel Ejderha Formu sezon boyunca birkaç kez yenilenir. Ancak set parçalarını değiştirmene ya da atmana gerek yoktur; özelliklerini, Ejderha Formu parçalarını geliştirmeye yarayan özel bir eşya olan Ejderha Nişanları ile güncellemen yeterlidir.",
      },
    },
    "classes.html": {
      title: {
        fr: "Guide Ark : Classes",
        de: "Ark-Leitfaden: Klassen",
        tr: "Ark Rehberi: Sınıflar",
      },
      classes_page_01: {
        fr: "Classes",
        de: "Klassen",
        tr: "Sınıflar",
      },
    },
    "aspects.html": {
      title: {
        fr: "Guide Ark : Aspects",
        de: "Ark-Leitfaden: Aspekte",
        tr: "Ark Rehberi: Aspektler",
      },
      aspects_page_01: {
        fr: "Informations générales",
        de: "Allgemeine Informationen",
        tr: "Genel bilgiler",
      },
      aspects_page_02: {
        fr: "Dans « Allods Online », 11 classes différentes sont proposées aux joueurs, chacune possédant une mécanique unique. Le choix d’un aspect pour la suite de votre progression vous aidera à trouver votre place dans n’importe quel groupe.",
        de: "In „Allods Online“ stehen den Spielern 11 verschiedene Klassen zur Verfügung, von denen jede ihre eigene einzigartige Spielmechanik besitzt. Die Wahl eines bestimmten Aspekts für dein weiteres Spiel hilft dir dabei, in jeder Gruppe deinen Platz zu finden.",
        tr: "“Allods Online”da oyuncuların erişebildiği 11 farklı sınıf vardır ve her biri kendine özgü mekaniklere sahiptir. İleride kullanacağın belirli bir aspekti seçmek, herhangi bir grupta kendine uygun yeri bulmana yardımcı olur.",
      },
      aspects_page_03: {
        fr: "Les aspects sont des compétences activables qui renforcent considérablement un rôle précis de la classe. Un seul aspect peut être actif à la fois.",
        de: "Aspekte sind aktivierbare Fähigkeiten, die die jeweilige Rolle einer Klasse deutlich verstärken. Gleichzeitig kann immer nur ein Aspekt aktiv sein.",
        tr: "Aspektler, bir sınıfın belirli rolünü ciddi biçimde güçlendiren etkinleştirilebilir yeteneklerdir. Aynı anda yalnızca bir aspekt etkin olabilir.",
      },
      aspects_page_04: {
        fr: "Les joueurs peuvent choisir l’un des aspects suivants :",
        de: "Spieler können einen der folgenden Aspekte wählen:",
        tr: "Oyuncular aşağıdaki aspektlerden birini seçebilir:",
      },
      aspects_page_05: {
        fr: "<span class=\"accent-white-bold\">L’aspect d’attaque</span> augmente les dégâts infligés d’un maximum de 30 %.",
        de: "<span class=\"accent-white-bold\">Der Angriffsaspekt</span> erhöht den verursachten Schaden um bis zu 30 %.",
        tr: "<span class=\"accent-white-bold\">Saldırı aspekti</span> verilen hasarı en fazla %30 artırır.",
      },
      aspects_page_06: {
        fr: "<span class=\"accent-white-bold\">L’aspect de défense</span> augmente les points de vie d’un maximum de 30 %, et la menace générée de 4 à 12 fois.",
        de: "<span class=\"accent-white-bold\">Der Verteidigungsaspekt</span> erhöht die Gesundheit um bis zu 30 % und die erzeugte Bedrohung auf das 4- bis 12-Fache.",
        tr: "<span class=\"accent-white-bold\">Savunma aspekti</span> can miktarını en fazla %30, oluşturulan tehdidi ise 4 ila 12 kat artırır.",
      },
      aspects_page_07: {
        fr: "<span class=\"accent-white-bold\">L’aspect de soin</span> augmente les soins produits d’un maximum de 30 %.",
        de: "<span class=\"accent-white-bold\">Der Heilungsaspekt</span> erhöht die gewirkte Heilung um bis zu 30 %.",
        tr: "<span class=\"accent-white-bold\">İyileştirme aspekti</span> yapılan iyileştirmeyi en fazla %30 artırır.",
      },
      aspects_page_08: {
        fr: "<span class=\"accent-white-bold\">L’aspect de soutien</span> augmente la durée des effets de soutien de 50 à 200 %.",
        de: "<span class=\"accent-white-bold\">Der Unterstützungsaspekt</span> erhöht die Dauer von Unterstützungseffekten um 50 bis 200 %.",
        tr: "<span class=\"accent-white-bold\">Destek aspekti</span> destek etkilerinin süresini %50 ile %200 arasında artırır.",
      },
      aspects_page_09: {
        fr: "De nombreuses compétences et rubis de classe sont aussi renforcés par l’aspect actif. Pour chaque classe, ces rubis et compétences restent uniques.",
        de: "Viele Klassenfähigkeiten und Rubine werden zusätzlich durch den aktiven Aspekt verstärkt. Für jede Klasse sind solche Rubine und Fähigkeiten einzigartig.",
        tr: "Birçok sınıf yeteneği ve rubisi, etkin aspekt tarafından ayrıca güçlendirilir. Her sınıf için bu tür rubiler ve yetenekler kendine özgüdür.",
      },
    },
  };

  const EN_COMMON_TRANSLATIONS = {
    allCategories: "All Categories",
    classesInfoHeading: "Class Information",
    classBard: "Bard",
    classScout: "Scout",
    classMage: "Mage",
    classWarrior: "Warrior",
    classNecromancer: "Necromancer",
    classPriest: "Priest",
    classPaladin: "Paladin",
    classMystic: "Mystic",
    classEngineer: "Engineer",
    classDemonologist: "Demonologist",
    classPagan: "Pagan",
  };

  const EN_PAGE_TRANSLATIONS = {
    "story.html": {
      title: "Ark Guide: Story",
      story_01: "Story",
      story_02:
        "At the beginning of your journey through the world of Sarnaut, you need to reach this season's maximum level, which is 120 this year. To do that, you must follow the new storyline on the allod Kvator, complete the quest chain, and uncover all of its secrets.",
      story_03: `To unlock the quest chain, you need to speak to the nearest postman. They can be found in every location, and all you need to do is click the letter icon ${ICONS.mail} on the map <span class="color-lyellow">(hotkey: <b>M</b>)</span>.`,
      story_04: 'The journey to Kvator begins with the letter "Urgent News from Kvatokh" sent by the Chancellery.',
      story_05:
        "This letter will grant you access to the first quest, after which you should head to your faction leader to continue.",
    },
    "worls_secrets.html": {
      title: "Ark Guide: World Secrets",
      worls_secrets_01: "World Secrets",
      worls_secrets_02:
        "Throughout your adventures, you can greatly influence the history of Sarnaut, uncover its Secrets, and receive valuable rewards in return: additional ruby points, skill points, and equipment pieces. To do this, you need to complete story quests and defeat powerful enemies.",
      worls_secrets_03: `To see which quests must be completed in order to finish a Secret, open the Quest Journal ${ICONS.magicScroll} <span class="color-lyellow">(hotkey: <b>L</b>)</span>, then click the special tab ${ICONS.secret}.`,
      worls_secrets_04:
        "In this section of the journal, you will find both unfinished World Secrets and their clues, as well as those you have already completed and received a reward for.",
      worls_secrets_05: `After completing quests of this kind, be sure to visit the Keeper of Secrets ${ICONS.secret}, who awaits heroes in your faction's capital: Lyubomudr Somov in Aidenus Tower and Mark Staritsyn on the second floor of the Eye of the World. To do that, simply click the required icon on the minimap.`,
      worls_secrets_06:
        "They will tell you how important the mystery you solved turned out to be and then reward you for your efforts.",
    },
    "guilds.html": {
      title: "Ark Guide: Guilds",
      guilds_01: "Guilds",
      guilds_02:
        "To reach the maximum level more easily and find friends more quickly, you can join a guild: there you will receive both valuable advice from your companions and help speeding up your experience gain, if the guild has the appropriate bonus.",
      guilds_03:
        "Joining a guild does not require any complicated conditions: simply contact players you know or write in world chat that you are looking for a guild invitation. You may even be invited as soon as you arrive in the capital, because guilds are always in need of new recruits.",
      guilds_04: `After accepting the invitation, just click the guild icon ${ICONS.guild} <span class="color-lyellow">(hotkey: <b>G</b>)</span> to learn everything about the guild you have joined: its members, latest news, information, and all available bonuses:`,
      guilds_05:
        "And to communicate with your guildmates, you can always use the special chat tab. Just press Enter and choose the desired tab using the arrow on the left:",
      guilds_06:
        "<b>Do not hesitate to write in chat</b>: guildmates are always happy to help newcomers with either advice or action.",
    },
    "activities.html": {
      title: "Ark Guide: Activities",
      activities_01: "Activities",
      activities_02:
        "In the world of Allods Online, every player can choose their own path of progression and the activities that suit them best. We are going to introduce the main ones.",
      activities_03: "Astral Islands",
      activities_04: `To access these islands, use the Group Search window ${ICONS.matchMaking} <span class="color-lyellow">(hotkey: <b>Ctrl+M</b>)</span> and then the <b>Adventures</b> tab. After that, choose the role you want and click <b>Join</b>.`,
      activities_05:
        "On the Astral Islands of the current layer, defeating enemies will reward you with equipment of varying efficiency, resources for improving your gear and your character, gold, and many other things.",
      activities_06: "Battles",
      activities_07: `To join a battle or duel, use the Group Search window ${ICONS.matchMaking} <span class="color-lyellow">(hotkey: <b>Ctrl+M</b>)</span>, then open the <b>Battles</b> tab and choose the <b>Random Battle</b> option.`,
      activities_08:
        "There are several types of battles in the game, and players are sent to them at random. Each one pits two teams of 12 players against each other, assembled randomly from different factions and servers.",
      activities_09:
        'We recommend paying attention to the <b>"Chaos"</b> mode, available from Friday to Sunday, as well as the <b>"Confrontation of Chaos"</b> quest, which will grant you additional rewards.',
      activities_10:
        "By taking part in battles, you can obtain resources for developing your character as well as a special currency: <b>Emblems of Confrontation</b>. The merchants Lognar Toropyga in Novograd and Iasskul Sekhet in Nezebgrad sell various useful items: elixirs, mounts, equipment, Dragon Form, artifacts, and rare costumes.",
      activities_11: "Order",
      activities_12:
        "Any player who has reached the maximum level can join one of the three Orders. An Order influences almost every activity in the game and allows you to obtain additional rewards for taking part in battles and adventures.<br/><br/>To join an Order, you need to complete a quest chain that begins with Cassandra, Mistress of Fates, in the Aed capital of Ammra.",
      activities_13: `You can view your Order and all related information using the button ${ICONS.order} <span class="color-lyellow">(hotkey: <b>Ctrl+G</b>)</span>:`,
      activities_14:
        "The Order brings together players of all races, factions, and servers. However, members of the same Order who belong to enemy factions still remain hostile to one another and can, as before, fight in zones where player-versus-player combat is allowed. Players belonging to an Order earn prestige in various activities, and the amount of prestige obtained determines the scale and assortment of items available in the Order Warehouse.",
      activities_15:
        "Gifts of the Source are bonuses that increase the prestige, resources, or experience gained by the player in various game activities.",
      activities_16:
        "Every day, all Order members with a rank can vote for three Gifts. The higher the character's rank in the Order, the more weight their vote carries. The three Gifts that receive the most votes become active the next day and apply to all Order members without exception.",
      activities_17: `<a href="https://allods.ru/static/ingame/comeback-guide17/activities/orders_blood_trial.html"><b>Blood Trial</b></a> is a solo activity intended for players who have reached the maximum level. It is closely tied to Orders and Prestige, because your results in the Blood Trial determine the quantity and value of the rewards available from the Order Quartermaster.`,
      activities_18:
        "At last, it is time to talk about the rewards you can obtain by earning prestige and taking an active part in the life of your Order.",
      activities_19:
        "In addition to being able to vote and receive daily bonuses, every Order member gains access to the Order Warehouse as well as special Titles and Emblems. But be careful: the goods <b>are refreshed every two weeks</b>, so do not forget to restock.",
      activities_20:
        "The Order Warehouse is a special stall containing useful items that members of the organization can obtain for free. You can review the available assortment and collect the items you need from the Order Quartermasters, who can be found in Ammra or in your faction's Astral Academy.",
    },
    "equipment.html": {
      title: "Ark Guide: Equipment",
      equipment_01: "Equipment",
      equipment_02: `Every warrior worthy of the name needs a good set of armor: how else can battles be won? To obtain basic equipment, we recommend heading to the <a href="https://launcher-update.allods-developers.eu/static/comeback-guide-ark/pages/activities.html"><b>Astral Islands</b></a> of the current layer. This can be done by opening the Group Search menu ${ICONS.matchMaking} <span class="color-lyellow">(hotkey: <b>Ctrl+M</b>)</span>, going to the <b>"Adventures"</b> tab, and then clicking <b>"Join"</b>. The equipment obtained on the islands can and should be improved, and we explained the available methods in the article <a href="https://launcher-update.allods-developers.eu/static/comeback-guide-ark/pages/equipment_improvement.html"><b>"Equipment Improvement"</b></a>.`,
      equipment_03: `In our game, equipment does not just make your character look more stylish: it also improves their stats. To see the bonuses provided by each piece of equipment, open the character menu ${ICONS.equipment} <span class="color-lyellow">(hotkey: <b>I</b>)</span>, where all worn armor is displayed.`,
      equipment_04: "To view the stats of any item, simply place the cursor over it:",
      equipment_05: `If you want to change certain stats, no problem! You can always use Defense Insignias ${ICONS.insigniaDefense} or Attack Insignias ${ICONS.insigniaAttack}, which are stored in your bag, in the <b>"Items"</b> section ${ICONS.bagThings}:`,
      equipment_06:
        "They can replace the defensive or offensive stats of the selected equipment piece with the next available value, shown in green in the description.",
      equipment_07:
        "You can experiment with stats, but keep in mind that insignias are consumed when used, so they should be used wisely.",
      equipment_08:
        "If you need new insignias, you can obtain them as rewards from certain game activities, such as Distortions, or buy them from merchants located in areas for high-level players, such as Evgeny Loykov in the Kingdom of Elements.",
      equipment_09: `If you need help choosing the required stats, you can consult the <a href="https://launcher-update.allods-developers.eu/static/comeback-guide-ark/pages/stats.html"><b>"Stats"</b></a> section of our little guide, or visit the <a href="https://launcher-update.allods-developers.eu/static/comeback-guide-ark/pages/library.html"><b>"Library"</b></a> section, which will show you where to find detailed information on our website.`,
    },
    "stats.html": {
      title: "Ark Guide: Stats",
      stats_01: "Stats",
      stats_02: `A character's stats define their power in the game. The better your equipment is, the higher your stat values will be, and the more stats you have, the stronger you become!<br/>You can open the stats menu from the character menu ${ICONS.equipment} <span class="color-lyellow">(hotkey: <b>I</b>)</span>.`,
      stats_03:
        "The <b>most important stats</b> are <b>Might</b>, the main multiplier for the damage you deal, and <b>Stamina</b>, which increases your total amount of health points. They only increase through improving equipment and leveling up your character, and it is impossible to use Attack or Defense Insignias on them.",
      stats_04: `The other stats are divided into offensive and defensive ones, with the main ones marked by a golden star. Their total amount also increases with equipment improvement and with the use of special items, such as food or potions. The amount in each category can be changed using Attack and Defense Insignias. We explained the use of Insignias in the article about <a href="https://launcher-update.allods-developers.eu/static/comeback-guide-ark/pages/equipment.html"><b>equipment</b></a>.`,
      stats_05: `When you play in the <a href="https://launcher-update.allods-developers.eu/static/comeback-guide-ark/pages/aspects.html"><b>attack aspect</b></a>, the main offensive stats are Determination, Proficiency, and Brutality, while the main defensive stats are Fortitude and Bloodlust. When using insignias, make sure that Determination is higher than Proficiency and Brutality, and that Fortitude is higher than Bloodlust.`,
      stats_06: `The game also includes secondary stats such as Dominance, Luck, Vitality, Caution, and others. They are used to increase the effectiveness of your class in the attack aspect or when choosing other aspects such as Defense, Healing, or Support. Experimenting with these stats can be very useful, but it can also reduce your combat effectiveness. For more advanced results, you can consult the Guides section in the <a href="https://launcher-update.allods-developers.eu/static/comeback-guide-ark/pages/library.html"><b>library</b></a>.`,
    },
    "equipment_improvement.html": {
      title: "Ark Guide: Equipment Improvement",
      equipment_improvement_01: "Equipment Improvement",
      equipment_improvement_02:
        "Current and relevant equipment is an essential matter for every active player, because the better the equipment, the greater your character's power in the game.",
      equipment_improvement_03:
        "Basic equipment can be obtained on the Astral Islands of the current layer, bought at the auction house, or acquired from other players. Each piece of equipment can have its efficiency, quality, and level increased.",
      equipment_improvement_04:
        "Attention: improving equipment obtained on Kvator and from Naia Vikhrevaya is limited. To obtain equipment that can be improved up to maximum values, we recommend using the methods mentioned above.",
      equipment_improvement_05:
        "At the beginning, you will receive equipment of Fair quality. To improve your equipment, you need to go to the Anvil in the faction capitals or to the Astral Academy.",
      equipment_improvement_06:
        "To improve equipment, there are recipes that require various components, which can be obtained in the activities of our game.",
      equipment_improvement_07:
        "By placing the cursor over each resource, you will be able to see where it can be obtained.",
      equipment_improvement_08:
        "Item efficiency is improved by using Hero's Insignias on the equipment piece. Maximum efficiency can reach 115%, and both offensive and defensive efficiency increase at the same time. Hero's Insignias are created using a special recipe at the Artifact Anvil, and the main resource required is the Hero's Insignia Sign. The image below shows where this resource can be obtained.",
      equipment_improvement_09:
        "The quality of an equipment piece is improved with an Enchantment Scroll. It is possible to gradually upgrade an item from Fair quality to Remarkable, Rare, and then Legendary.",
      equipment_improvement_10: `If you need help refining your equipment, you can visit the <a href="https://launcher-update.allods-developers.eu/static/comeback-guide-ark/pages/library.html"><b>"Library"</b></a> section, which will show you where to find detailed information on our website.`,
    },
    "seasons_layers.html": {
      title: "Ark Guide: Seasons and Layers",
      seasons_layers_01: "Seasons and Layers",
      seasons_layers_02:
        "In Allods Online, there is one major main season as well as mini-seasons, also called Astral layers.",
      seasons_layers_03:
        "The game has five mini-seasons: Emerald, Azure, Crimson, Amber, and Lost. They each last an average of 10 weeks, except for Lost, which lasts 11 weeks.",
      seasons_layers_04: `To find out which layer is currently active, open the Group Search menu ${ICONS.matchMaking} <span class="color-lyellow">(hotkey: <b>Ctrl+M</b>)</span> and go to the <b>"Adventures"</b> tab. You can also learn about the change of mini-season through the news.`,
      seasons_layers_05:
        "Some components needed for improving equipment are available only in the current Astral layer and will no longer be usable afterward. So pay close attention to what you intend to buy at the auction house. The equipment pieces themselves remain with you forever; you simply need to use a Reinforcement Scroll when moving from one layer to the next.",
      seasons_layers_06:
        "<b>The main season lasts 52 weeks</b>, and when a major expansion is installed, <b>part of the character's values</b> <b>is reset</b>, which we <b>always announce in advance</b>.",
    },
    "dragon_tears.html": {
      title: "Ark Guide: Dragon Tears",
      dragon_tears_01: "Dragon Tears",
      dragon_tears_02:
        'Each class has two unique abilities that become available at level 52. To be activated, they do not use the class resource, but the item "Dragon Tears". These skills are very useful and can become one of the decisive factors in a fight when used correctly.',
      dragon_tears_03:
        "By placing the cursor over the relevant ability, you will see at the end of its description the information showing that the damage or duration increases when higher-quality tears are used.",
      dragon_tears_04: `At the beginning of the game, you will only have access to consumable tears of the initial rank, namely Muddy Dragon Tears ${ICONS.dragonTearMuddy}, sold by Mila Meshcherskaya in Novograd and Yulia Dobrynina in Nezebgrad.`,
      dragon_tears_05: `Once you reach Trusted reputation with the <b>Order of the Tear</b>, consumable Clear Dragon Tears ${ICONS.dragonTearClear} will become available for sale. And if you accept the quest "What Do Dragons Cry For?" and then complete its daily follow-up quests, you will eventually be able to obtain a Frozen Dragon Tear ${ICONS.dragonTearFrozen}, which will not be consumed when used. By completing the daily quests, you will also receive consumable Pure Dragon Tears ${ICONS.dragonTearPure}.`,
      dragon_tears_06: `If you have any amount of Dragon Tears in your bag ${ICONS.backpack} <span class="color-lyellow">(hotkey: <b>B</b>)</span>, you need to equip them on your character in order to activate the corresponding abilities. Just click the tear icon with <b>RMB</b>, and it will be equipped immediately!`,
      dragon_tears_07:
        "There are also Dragon Tears of higher quality in the game, and while playing you will discover where to obtain them.",
    },
    "class_change.html": {
      title: "Ark Guide: Class Change",
      class_change_01: "Class Change",
      class_change_02:
        "If at some point you realize that the chosen class does not suit you, that is not a problem! To solve this issue, you can use Soul Particles.",
      class_change_03: `Particles are special fragments that allow you, if you wish, to change the character's class. A character can store up to four of them, and you can see how many you have by opening the character menu ${ICONS.equipment} <span class="color-lyellow">(hotkey: <b>I</b>)</span>, then choosing the <b>"Valuables"</b> tab and the <b>"Class Change"</b> section:`,
      class_change_04: `Particles are granted automatically every Thursday. Additional Particles can also be obtained by completing the daily quests "Not a Day Without a Gift!", available in a separate menu ${ICONS.loginLottery} <span class="color-lyellow">(hotkey: <b>Alt+L</b>)</span>: one Particle for seven completed quests.`,
      class_change_05: `If you have enough Particles, open the Career menu ${ICONS.career} <span class="color-lyellow"> (hotkey: <b>N</b>)</span> and click the small button at the bottom:`,
      class_change_06:
        "A menu listing the available classes will then appear, and you can choose the one that suits you best! After the class change, one Particle will disappear and all valuable equipment will be replaced with more appropriate gear.",
      class_change_07:
        "You should also keep in mind that some classes may not suit the chosen race and that you will then need to change race as well: for example, Elves cannot be Pagans, and there are no Scouts among the resurrected Zems.",
    },
    "map.html": {
      title: "Ark Guide: Map",
      map_01: "Map of Novograd",
      map_02: "Map of Novograd",
      map_03: "Map of Nezebgrad",
    },
    "library.html": {
      title: "Ark Guide: Library",
      library_01: "Library",
      library_02:
        "Do not worry if you did not find the game information you were looking for in our small tips: you can get much more detailed knowledge on the official game website.",
      library_03:
        "To do that, go to the main page of the Allods Online website, then click the banner on the right:",
      library_04:
        "There you will find all the details about developing your character, the game's activities, and many other things!",
    },
    "dragon_form.html": {
      title: "Ark Guide: Dragon Form",
      dragon_form_01: "Equipment",
      dragon_form_02: "Dragon Form and Set Equipment Pieces",
      dragon_form_03:
        'Dragon Form is an additional equipment set that can be obtained for certain currencies or through certain activities. Each Dragon Form item increases your Might and Stamina stats and also raises the overall level of your equipment. In addition to the ordinary pieces, there are special named <span class="accent-white-bold">Dragon Form equipment sets</span>: they not only improve your stats, but also grant special bonuses when a certain number of set pieces are equipped. Sets can be combined with one another, and a single character can assemble up to 3 sets of Dragon Form set items, between which you can switch freely.',
      dragon_form_04:
        "Various pieces of the basic Dragon Form equipment can be purchased from Erfar Krasnobay, obtained by defeating powerful opponents while clearing the Observatory on normal or high difficulty, or purchased for achievement marks from the quartermasters of the fortune soldiers. Higher-level dragon relics can be obtained in the current group adventure by defeating powerful enemies. They can also be purchased for a special currency that is earned through victories in 3v3 and 6v6 duels.",
      dragon_form_05:
        "Set pieces, in turn, can be obtained with some chance while completing Astral Islands and heroic adventures, by purchasing special packs from merchants, and by completing high-difficulty group adventures. In addition, players can change the affiliation of an equipment set, or turn a basic Dragon Form item into a Set item using special Seals, which can sometimes drop instead of a set piece.",
      dragon_form_06:
        'The game also includes a handbook for Dragon Relic sets, which can be opened using the corresponding button in the upper-left corner of the character window <span class="accent-white-bold">(F12)</span>. There you can find out which sets exist in the game, what makes them unique, and exactly where to obtain a specific set.',
      dragon_form_07:
        "The basic Dragon Form is replaced several times during the season, but Set items do not need to be changed or thrown away. It is enough to update their stats using Dragon Insignias, a special item for improving Dragon Form elements.",
    },
    "classes.html": {
      title: "Ark Guide: Classes",
      classes_page_01: "Classes",
    },
    "aspects.html": {
      title: "Ark Guide: Aspects",
      aspects_page_01: "General Information",
      aspects_page_02:
        'In "Allods Online", players have access to 11 different classes, each unique in its mechanics. Choosing a specific aspect for your further progression will help you find your place in any group.',
      aspects_page_03:
        "Aspects are activatable abilities that significantly strengthen a specific class role. Only one aspect can be active at a time.",
      aspects_page_04: "Players can choose one of the following aspects:",
      aspects_page_05:
        '<span class="accent-white-bold">The attack aspect</span> increases damage dealt by up to 30%.',
      aspects_page_06:
        '<span class="accent-white-bold">The defense aspect</span> increases health by up to 30%, and generated threat by 4 to 12 times.',
      aspects_page_07:
        '<span class="accent-white-bold">The healing aspect</span> increases healing done by up to 30%.',
      aspects_page_08:
        '<span class="accent-white-bold">The support aspect</span> increases the duration of support effects by 50 to 200%.',
      aspects_page_09:
        "Many class abilities and rubies are additionally strengthened by the active aspect. For each class, such rubies and abilities are unique.",
    },
  };

  function addEnglishTranslations(target, englishEntries) {
    Object.entries(englishEntries).forEach(([key, value]) => {
      if (value && typeof value === "object" && !Array.isArray(value)) {
        target[key] = target[key] || {};
        addEnglishTranslations(target[key], value);
        return;
      }

      target[key] = target[key] || {};
      target[key].en = value;
    });
  }

  addEnglishTranslations(COMMON_TRANSLATIONS, EN_COMMON_TRANSLATIONS);
  addEnglishTranslations(PAGE_TRANSLATIONS, EN_PAGE_TRANSLATIONS);

  function normalizeLanguage(value) {
    if (!value) {
      return null;
    }

    const lowerValue = String(value).toLowerCase();
    if (lowerValue === "ru") {
      return "en";
    }

    if (SUPPORTED_LANGUAGES.includes(lowerValue)) {
      return lowerValue;
    }

    const shortValue = lowerValue.split("-")[0];
    if (shortValue === "ru") {
      return "en";
    }

    return SUPPORTED_LANGUAGES.includes(shortValue) ? shortValue : null;
  }

  function getStoredLanguage() {
    try {
      return normalizeLanguage(window.localStorage.getItem(STORAGE_KEY));
    } catch (error) {
      return null;
    }
  }

  function setStoredLanguage(language) {
    try {
      window.localStorage.setItem(STORAGE_KEY, language);
    } catch (error) {
      return null;
    }

    return null;
  }

  function getPageName() {
    const parts = window.location.pathname.split("/");
    return parts[parts.length - 1] || "index.html";
  }

  function getInitialLanguage() {
    const params = new URLSearchParams(window.location.search);
    return (
      normalizeLanguage(params.get("lang")) ||
      getStoredLanguage() ||
      normalizeLanguage(window.navigator.language) ||
      "en"
    );
  }

  function resolveTranslation(pageTranslations, key, language) {
    if (pageTranslations[key] && pageTranslations[key][language]) {
      return pageTranslations[key][language];
    }

    if (COMMON_TRANSLATIONS[key] && COMMON_TRANSLATIONS[key][language]) {
      return COMMON_TRANSLATIONS[key][language];
    }

    return null;
  }

  function syncCurrentUrl(language) {
    const url = new URL(window.location.href);
    if (language === "en") {
      url.searchParams.delete("lang");
    } else {
      url.searchParams.set("lang", language);
    }

    window.history.replaceState({}, "", `${url.pathname}${url.search}${url.hash}`);
  }

  function syncInternalLinks(language) {
    const links = document.querySelectorAll("a[href]");
    links.forEach((link) => {
      const href = link.getAttribute("href");
      if (!href || href.startsWith("#")) {
        return;
      }

      let url;
      try {
        url = new URL(href, window.location.href);
      } catch (error) {
        return;
      }

      const fileName = url.pathname.split("/").pop();
      if (!GUIDE_PAGES.has(fileName)) {
        return;
      }

      if (language === "en") {
        url.searchParams.delete("lang");
      } else {
        url.searchParams.set("lang", language);
      }

      link.href = url.origin === window.location.origin ? `${url.pathname}${url.search}${url.hash}` : url.toString();
    });
  }

  function buildToolbar() {
    const layoutScroll = document.querySelector(".layout-scroll");
    if (!layoutScroll) {
      return null;
    }

    const toolbar = document.createElement("div");
    toolbar.className = "guide-toolbar";

    const inner = document.createElement("div");
    inner.className = "guide-toolbar__inner";

    const label = document.createElement("span");
    label.className = "guide-toolbar__label";
    label.setAttribute("data-guide-language-label", "");

    inner.appendChild(label);

    SUPPORTED_LANGUAGES.forEach((language) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "guide-lang-btn";
      button.dataset.lang = language;
      button.textContent = language.toUpperCase();
      inner.appendChild(button);
    });

    toolbar.appendChild(inner);
    layoutScroll.insertBefore(toolbar, layoutScroll.firstChild);

    return toolbar;
  }

  function updateToolbarLanguage(toolbar, language) {
    const label = toolbar.querySelector("[data-guide-language-label]");
    if (label) {
      label.textContent = LANGUAGE_LABELS[language] || LANGUAGE_LABELS.en;
    }

    toolbar.querySelectorAll(".guide-lang-btn").forEach((button) => {
      const isActive = button.dataset.lang === language;
      button.classList.toggle("is-active", isActive);
      button.setAttribute("aria-pressed", isActive ? "true" : "false");
    });
  }

  function initGuidePage() {
    const pageName = getPageName();
    const pageTranslations = PAGE_TRANSLATIONS[pageName];

    if (!pageTranslations) {
      return;
    }

    const translatableElements = Array.from(document.querySelectorAll("[data-i18n]"));
    translatableElements.forEach((element) => {
      element.dataset.i18nDefault = element.innerHTML;
    });

    const defaultTitle = document.title;
    const toolbar = buildToolbar();
    if (!toolbar) {
      return;
    }

    const applyLanguage = (language) => {
      const resolvedLanguage = normalizeLanguage(language) || "en";

      document.documentElement.lang = resolvedLanguage;
      document.body.classList.add("guide-page");

      translatableElements.forEach((element) => {
        const key = element.dataset.i18n;
        const translation = resolveTranslation(pageTranslations, key, resolvedLanguage);
        element.innerHTML = translation || element.dataset.i18nDefault || "";
      });

      const translatedTitle = pageTranslations.title && pageTranslations.title[resolvedLanguage];
      document.title = translatedTitle || defaultTitle;

      updateToolbarLanguage(toolbar, resolvedLanguage);
      setStoredLanguage(resolvedLanguage);
      syncCurrentUrl(resolvedLanguage);
      syncInternalLinks(resolvedLanguage);
    };

    toolbar.addEventListener("click", (event) => {
      const target = event.target.closest(".guide-lang-btn");
      if (!target) {
        return;
      }

      applyLanguage(target.dataset.lang);
    });

    applyLanguage(getInitialLanguage());
  }

  document.addEventListener("DOMContentLoaded", initGuidePage);
})();
