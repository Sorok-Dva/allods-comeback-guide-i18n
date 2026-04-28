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
    "dragon_form.html",
    "seasons_layers.html",
    "classes.html",
    "aspects.html",
    "dragon_tears.html",
    "class_change.html",
    "map.html",
    "library.html",
  ]);
  const LANGUAGE_LABELS = {
    en: "Language",
    fr: "Langue",
    de: "Sprache",
    tr: "Dil",
  };

  const ICONS = {
    magicBall:
      '<img src="./assets/img/slides/magic_ball.png" class="img-icon" draggable="false" />',
    map: '<img src="./assets/img/slides/map.png" class="img-icon" draggable="false" />',
    magicScroll:
      '<img src="./assets/img/slides/magic_scroll.png" class="img-icon" draggable="false" />',
    backpack:
      '<img src="./assets/img/slides/backpack.png" class="img-icon" draggable="false" />',
    backpackTab:
      '<img src="./assets/img/slides/backpack_tabs.png" class="img-icon obj-cover covered" draggable="false" />',
    career:
      '<img src="./assets/img/slides/career.png" class="img-icon" draggable="false" />',
    mentor:
      '<img src="./assets/img/slides/mentor.png" class="img-icon" draggable="false" />',
    talentBook:
      '<img src="./assets/img/slides/talent_book.png" class="img-icon" draggable="false" />',
    skills:
      '<img src="./assets/img/slides/skills.png" class="img-icon" draggable="false" />',
    patronGifts:
      '<img src="./assets/img/slides/patron_gifts.png" class="img-icon" draggable="false" />',
    myrrhMerchants:
      '<img src="./assets/img/slides/myrr_merchants.png" class="img-icon" draggable="false" />',
    pin: '<img src="./assets/img/slides/pin.png" class="img-icon" draggable="false" />',
  };

  const COMMON_TRANSLATIONS = {
    allCategories: {
      fr: "Toutes les catégories",
      de: "Alle Kategorien",
      tr: "Tüm kategoriler",
    },
  };

  const GUIDE_TRANSLATIONS = {
    "index.html": {
      title: {
        fr: "Guide Ark : Bienvenue",
        de: "Ark-Leitfaden: Willkommen",
        tr: "Ark Rehberi: Hoş Geldin",
      },
      hero: {
        fr: "Voyageur, bienvenue dans le monde d’« Allods Online » !",
        de: "Reisender, willkommen in der Welt von „Allods Online“!",
        tr: "Gezgin, “Allods Online” dünyasına hoş geldin!",
      },
      intro1: {
        fr: `En utilisant l’Arche miraculeuse, vous vous êtes retrouvé à un pas des activités de niveau maximum. Vous êtes peut-être arrivé ici par une autre voie, mais auparavant de nombreuses zones et quêtes ont déjà été accomplies, et vous vous tenez maintenant devant le dernier obstacle : l’allod Kvator et son intrigue. Sur les ruines de Kvator, une grande lutte pour le pouvoir se déroule. La reine Svetlana Valirskaya revient pour reprendre son trône perdu. La Kanie est emportée par une vague de changements : les anciennes alliances s’effondrent et de nouvelles naissent des cendres. Vous pouvez en apprendre davantage dans cet <a href="https://allods.ru/static/ingame/comeback-guide17/update/index.html">article</a>. Pour savoir comment vous rendre à Kadagan, lisez <a href="https://launcher-update.allods-developers.eu/static/comeback-guide-ark/pages/story.html">ici</a>.`,
        de: `Durch die Wunderbare Arche bist du nur noch einen Schritt von Aktivitäten auf Maximalstufe entfernt. Vielleicht bist du auf einem anderen Weg hierher gelangt, doch zuvor wurden viele Gebiete und Quests bereits abgeschlossen, und nun stehst du vor dem letzten Hindernis — dem Allod Kvator und seiner Handlung. In den Ruinen von Kvator entfaltet sich ein großer Kampf um die Macht. Königin Svetlana Valirskaya kehrt zurück, um ihren verlorenen Thron zurückzuerobern. Kania wird von einer Welle des Wandels erfasst, alte Bündnisse zerbrechen und neue steigen aus der Asche auf. Mehr dazu erfährst du in diesem <a href="https://allods.ru/static/ingame/comeback-guide17/update/index.html">Artikel</a>. Um herauszufinden, wie du nach Kadagan gelangst, lies <a href="https://launcher-update.allods-developers.eu/static/comeback-guide-ark/pages/story.html">hier</a>.`,
        tr: `Mucizevi Ark’ı kullanarak kendini maksimum seviye etkinliklerine yalnızca bir adım uzaklıkta buldun. Buraya başka bir yoldan ulaşmış olabilirsin, ancak bundan önce birçok bölge ve görev tamamlandı ve şimdi önünde son engel duruyor: Kvator allodu ve onun hikâyesi. Kvator’un kalıntıları üzerinde iktidar için büyük bir mücadele yaşanıyor. Kraliçe Svetlana Valirskaya kaybettiği tahtını geri almak için dönüyor. Kania bir değişim dalgasıyla sarsılıyor; eski ittifaklar çöküyor ve küllerin arasından yenileri doğuyor. Bunun hakkında daha fazlasını bu <a href="https://allods.ru/static/ingame/comeback-guide17/update/index.html">makalede</a> öğrenebilirsin. Kadagan’a nasıl gideceğini öğrenmek için <a href="https://launcher-update.allods-developers.eu/static/comeback-guide-ark/pages/story.html">burayı</a> oku.`,
      },
      intro2: {
        fr: `Une pelote magique vous aidera à vous déplacer entre les lieux ${ICONS.magicBall}. Ouvrez la carte ${ICONS.map} <span class="color-lyellow"> (raccourci&nbsp;: <b>M</b>)</span>, sélectionnez l’objet souhaité dans n’importe quel lieu, double-cliquez dessus avec le <b>LMB</b>, et votre monture vous y conduira.`,
        de: `Eine magische Garnkugel hilft dir dabei, zwischen Orten zu reisen ${ICONS.magicBall}. Öffne die Karte ${ICONS.map} <span class="color-lyellow"> (Taste:&nbsp;<b>M</b>)</span>, wähle an einem beliebigen Ort das gewünschte Objekt aus, klicke es mit der <b>LMB</b> doppelt an, und dein Reittier bringt dich dorthin.`,
        tr: `Konumlar arasında hareket etmen için sana büyülü bir ip yumağı yardımcı olacak ${ICONS.magicBall}. Haritayı ${ICONS.map} <span class="color-lyellow"> (kısayol:&nbsp;<b>M</b>)</span> aç, herhangi bir konumda istediğin nesneyi seç, ona <b>LMB</b> ile çift tıkla ve bineğin seni oraya götürsün.`,
      },
      intro3: {
        fr: `Les quêtes des niveaux et zones précédents ont été terminées grâce à l’intervention magique du Parchemin miraculeux, et vous pouvez ouvrir le journal de quêtes ${ICONS.magicScroll} <span class="color-lyellow">(raccourci&nbsp;: <b>L</b>)</span> et constater que des quêtes avec les icônes suivantes sont disponibles`,
        de: `Quests aus früheren Stufen und Gebieten wurden dank des magischen Eingreifens der Wunderbaren Schriftrolle abgeschlossen, und du kannst das Questbuch ${ICONS.magicScroll} <span class="color-lyellow">(Taste:&nbsp;<b>L</b>)</span> öffnen und sehen, dass Quests mit den folgenden Symbolen verfügbar sind`,
        tr: `Önceki seviyeler ve bölgelerdeki görevler Mucizevi Parşömen’in büyülü müdahalesi sayesinde tamamlandı; görev günlüğünü ${ICONS.magicScroll} <span class="color-lyellow">(kısayol:&nbsp;<b>L</b>)</span> açarak aşağıdaki simgelere sahip görevlerin mevcut olduğunu görebilirsin`,
      },
      questNote: {
        fr: `Celles-ci peuvent être terminées plus tard, seul ou avec l’aide de futurs alliés dans le jeu. Le journal de quêtes affiche les quêtes acceptées par le personnage et pouvant être accomplies.`,
        de: `Diese kannst du später allein oder mit Hilfe zukünftiger Verbündeter im Spiel abschließen. Das Questbuch zeigt Quests an, die vom Charakter angenommen wurden und abgeschlossen werden können.`,
        tr: `Bunlar daha sonra tek başına ya da oyunda edineceğin müttefiklerin yardımıyla tamamlanabilir. Görev günlüğü, karakter tarafından kabul edilmiş ve tamamlanabilecek görevleri gösterir.`,
      },
      questSearch: {
        fr: `Si une quête importante a été annulée et que vous ne la trouvez pas, utilisez la fonction de recherche spéciale disponible dans le journal de quêtes <span class="color-lyellow">(raccourci&nbsp;: <b>L</b>)</span> ou sur le panneau de quêtes à droite`,
        de: `Wenn eine wichtige Quest abgebrochen wurde und du sie nicht finden kannst, nutze die spezielle Suchfunktion im Questbuch <span class="color-lyellow">(Taste:&nbsp;<b>L</b>)</span> oder auf der Questleiste rechts`,
        tr: `Önemli bir görev iptal edildiyse ve onu bulamıyorsan, Görev Günlüğü’nde <span class="color-lyellow">(kısayol:&nbsp;<b>L</b>)</span> ya da sağdaki görev panelinde bulunan özel arama işlevini kullan`,
      },
      closing: {
        fr: `Ensuite, nous vous expliquerons ce qui se trouve dans le sac de votre personnage et quoi en faire`,
        de: `Als Nächstes zeigen wir dir, was sich in der Tasche deines Charakters befindet und was du damit tun solltest`,
        tr: `Sıradaki bölümde karakterinin çantasında neler olduğunu ve onlarla ne yapman gerektiğini anlatacağız`,
      },
    },
    "2.html": {
      title: {
        fr: "Guide Ark : Sac",
        de: "Ark-Leitfaden: Tasche",
        tr: "Ark Rehberi: Çanta",
      },
      bagIntro: {
        fr: `Le sac de votre personnage s’ouvre avec la touche <b>B</b> ${ICONS.backpack}. Vous y trouverez quatre sections : <b>Objets</b>, <b>Quêtes</b>, <b>Artisanat</b> et <b>Objets de valeur</b>.`,
        de: `Die Tasche deines Charakters öffnet sich mit der Taste <b>B</b> ${ICONS.backpack}. Hier findest du vier Bereiche: <b>Gegenstände</b>, <b>Quests</b>, <b>Handwerk</b> und <b>Wertsachen</b>.`,
        tr: `Karakter çantan <b>B</b> tuşuyla açılır ${ICONS.backpack}. Burada dört bölüm bulacaksın: <b>Eşyalar</b>, <b>Görevler</b>, <b>Zanaat</b> ve <b>Değerliler</b>.`,
      },
      bagSections: {
        fr: `La section <b>« Objets »</b> ${ICONS.backpackTab} contient tout ce qui peut vous être utile pendant votre voyage : nourriture, potions, objets d’amélioration et monnaies du jeu. Dans <b>« Quêtes »</b> ${ICONS.backpackTab}, vous trouverez les objets clés liés à vos missions en cours. L’onglet <b>« Artisanat »</b> ${ICONS.backpackTab} conserve tout le nécessaire pour les professions et la fabrication d’objets. Et <b>« Objets de valeur »</b> ${ICONS.backpackTab} est l’endroit réservé aux découvertes les plus importantes : c’est là que vous trouverez les objets avec lesquels vous devez commencer votre aventure.`,
        de: `Der Bereich <b>„Gegenstände“</b> ${ICONS.backpackTab} enthält alles, was auf deiner Reise nützlich sein kann: Nahrung, Tränke, Verbesserungsgegenstände und Spielwährungen. Unter <b>„Quests“</b> ${ICONS.backpackTab} findest du Schlüsselgegenstände, die mit deinen aktuellen Aufgaben verbunden sind. Der Reiter <b>„Handwerk“</b> ${ICONS.backpackTab} bewahrt alles auf, was du für Berufe und die Herstellung von Gegenständen brauchst. Und <b>„Wertsachen“</b> ${ICONS.backpackTab} ist der Ort für die wichtigsten Funde: Hier entdeckst du die Gegenstände, mit denen du deine Reise beginnen solltest.`,
        tr: `<b>“Eşyalar”</b> bölümü ${ICONS.backpackTab} yolculuğunda işine yarayabilecek her şeyi içerir: yiyecek, iksirler, güçlendirme eşyaları ve oyun içi para birimleri. <b>“Görevler”</b> bölümünde ${ICONS.backpackTab} mevcut görevlerinle ilgili anahtar eşyaları bulacaksın. <b>“Zanaat”</b> sekmesi ${ICONS.backpackTab} meslekler ve eşya üretimi için gereken her şeyi saklar. <b>“Değerliler”</b> ${ICONS.backpackTab} ise en önemli buluntuların yeridir: macerana başlaman gereken eşyaları burada keşfedeceksin.`,
      },
      valuablesIntro: {
        fr: `Lorsque vous ouvrez l’onglet <b>« Objets de valeur »</b>, vous y trouvez :`,
        de: `Wenn du den Reiter <b>„Wertsachen“</b> öffnest, findest du dort:`,
        tr: `<b>“Değerliler”</b> sekmesini açtığında şunları bulacaksın:`,
      },
      listInventoryUpgrade: {
        fr: `<b>Améliorations d’inventaire</b> — des objets qui augmentent la capacité de votre sac et de votre banque ;`,
        de: `<b>Inventarerweiterungen</b> — Gegenstände, die die Kapazität deiner Tasche und deiner Bank erhöhen;`,
        tr: `<b>Envanter yükseltmeleri</b> — çantan ve bankanın kapasitesini artıran eşyalar;`,
      },
      listMount: {
        fr: `<b>Votre première monture</b> — un loup, qui vous aidera à parcourir les distances plus rapidement ;`,
        de: `<b>Dein erstes Reittier</b> — ein Wolf, der dir hilft, Entfernungen schneller zurückzulegen;`,
        tr: `<b>İlk bineğin</b> — mesafeleri daha hızlı aşmana yardımcı olacak bir Kurt;`,
      },
      listScroll: {
        fr: `<b>Parchemin miraculeux</b> — il accorde un gain de niveau à votre personnage ;`,
        de: `<b>Wunderbare Schriftrolle</b> — verleiht deinem Charakter einen Stufenaufstieg;`,
        tr: `<b>Mucizevi Parşömen</b> — karakterine seviye artışı sağlar;`,
      },
      listInstructions: {
        fr: `<b>Instructions du héros</b> — cet objet configure automatiquement vos compétences et aptitudes, équipe votre personnage d’un équipement de base, lui accorde un familier qui ramasse automatiquement le butin des ennemis vaincus et fournit des insignes d’Attaque et de Défense pour modifier vos caractéristiques ;`,
        de: `<b>Heldenanweisungen</b> — dieser Gegenstand konfiguriert deine Fähigkeiten und Talente automatisch, stattet deinen Charakter mit grundlegender Ausrüstung aus, gewährt dir ein Haustier, das Beute von besiegten Gegnern automatisch aufsammelt, und gibt dir Angriffs- und Verteidigungsinsignien zum Verändern deiner Werte;`,
        tr: `<b>Kahraman Talimatları</b> — bu eşya beceri ve yeteneklerini otomatik olarak ayarlar, karakterini temel ekipmanla donatır, yenilmiş düşmanlardan ganimeti otomatik toplayan bir evcil hayvan verir ve özelliklerini değiştirmek için Saldırı ve Savunma Nişanları sağlar;`,
      },
      listCoffer: {
        fr: `<b>Coffre de l’aventurier</b> — à l’intérieur, vous trouverez des montures permanentes, des potions de combat et des consommables utiles.`,
        de: `<b>Abenteurertruhe</b> — darin findest du permanente Reittiere, Kampftränke und nützliche Verbrauchsgegenstände.`,
        tr: `<b>Maceracı Sandığı</b> — içinde kalıcı binekler, savaş iksirleri ve kullanışlı sarf malzemeleri bulacaksın.`,
      },
      recommendation: {
        fr: `Nous vous recommandons d’activer ces objets aussi tôt que possible — ils rendront votre voyage bien plus facile !`,
        de: `Wir empfehlen dir, diese Gegenstände so früh wie möglich zu aktivieren — sie werden deine Reise erheblich erleichtern!`,
        tr: `Bu eşyaları mümkün olduğunca erken etkinleştirmeni öneririz — yolculuğunu çok daha kolay hale getirecekler!`,
      },
      nextPage: {
        fr: `À la page suivante, vous découvrirez le système de compétences et la manière de configurer votre personnage.`,
        de: `Auf der nächsten Seite erfährst du mehr über das Fähigkeitensystem und darüber, wie du deinen Charakter einrichtest.`,
        tr: `Bir sonraki sayfada yetenek sistemini ve karakterini nasıl yapılandıracağını öğreneceksin.`,
      },
    },
    "3.html": {
      title: {
        fr: "Guide Ark : Compétences",
        de: "Ark-Leitfaden: Fähigkeiten",
        tr: "Ark Rehberi: Yetenekler",
      },
      setupIntro: {
        fr: `Après avoir utilisé les Instructions du héros, votre personnage a automatiquement reçu une <b>configuration de compétences et d’aptitudes de base</b> adaptée à la classe choisie.`,
        de: `Nach der Verwendung der Heldenanweisungen hat dein Charakter automatisch eine <b>grundlegende Fähigkeits- und Talentkonfiguration</b> erhalten, die zur gewählten Klasse passt.`,
        tr: `Kahraman Talimatları’nı kullandıktan sonra karakterin seçilen sınıfa uygun <b>temel bir beceri ve yetenek düzenini</b> otomatik olarak aldı.`,
      },
      careerWindow: {
        fr: `Cette configuration est disponible dans la <b>fenêtre de carrière</b> ${ICONS.career} <span class="color-lyellow"> (raccourci&nbsp;: <b>N</b>)</span>`,
        de: `Diese Konfiguration ist im <b>Karrierefenster</b> ${ICONS.career} <span class="color-lyellow"> (Taste:&nbsp;<b>N</b>)</span> verfügbar`,
        tr: `Bu düzen <b>Kariyer penceresinde</b> ${ICONS.career} <span class="color-lyellow"> (kısayol:&nbsp;<b>N</b>)</span> bulunur`,
      },
      findHere: {
        fr: `Vous y trouverez :`,
        de: `Dort findest du:`,
        tr: `Burada şunları bulacaksın:`,
      },
      findHereAbility: {
        fr: `Un ensemble de capacités actives — la base de votre stratégie de combat ;`,
        de: `Eine Reihe aktiver Fähigkeiten — die Grundlage deiner Kampfstrategie;`,
        tr: `Bir dizi aktif yetenek — savaş stratejinin temeli;`,
      },
      findHereNodes: {
        fr: `Des nœuds de développement — des améliorations spéciales qui renforcent différents aspects de votre personnage.`,
        de: `Entwicklungsknoten — besondere Verbesserungen, die verschiedene Aspekte deines Charakters verstärken.`,
        tr: `Gelişim düğümleri — karakterinin farklı yönlerini güçlendiren özel geliştirmeler.`,
      },
      trainer: {
        fr: `Plus tard, vous pourrez <b>modifier votre configuration</b> auprès d’un <b>entraîneur de classe</b> contre de l’or. Les entraîneurs se trouvent dans les capitales des factions et sont marqués d’une icône spéciale ${ICONS.mentor}.`,
        de: `Später kannst du deine <b>Konfiguration ändern</b> und zwar gegen Gold bei einem <b>Klassentrainer</b>. Trainer findest du in den Fraktionshauptstädten; sie sind mit einem besonderen Symbol markiert ${ICONS.mentor}.`,
        tr: `İleride düzenini altın karşılığında bir <b>sınıf eğitmeninde</b> <b>değiştirebileceksin</b>. Eğitmenler fraksiyon başkentlerinde bulunur ve özel bir simgeyle işaretlenir ${ICONS.mentor}.`,
      },
      skillBook: {
        fr: `Votre personnage possède aussi un <b>Livre des compétences</b> ${ICONS.talentBook} <span class="color-lyellow">(raccourci&nbsp; <b>P</b>)</span> — la fenêtre principale dans laquelle vous pouvez consulter toutes les compétences disponibles.`,
        de: `Dein Charakter besitzt außerdem ein <b>Fähigkeitenbuch</b> ${ICONS.talentBook} <span class="color-lyellow">(Taste&nbsp; <b>P</b>)</span> — das Hauptfenster, in dem du alle verfügbaren Fähigkeiten einsehen kannst.`,
        tr: `Karakterinin ayrıca bir <b>Yetenek Kitabı</b> ${ICONS.talentBook} <span class="color-lyellow">(kısayol&nbsp; <b>P</b>)</span> vardır — burada mevcut tüm yetenekleri inceleyebileceğin ana pencere bulunur.`,
      },
      skillsTab: {
        fr: `Dans l’onglet Compétences ${ICONS.skills}, vous trouverez des aptitudes qui peuvent être utilisées en combat et <b>glissées sur la barre d’action</b>. Elles sont réparties en capacités offensives, défensives et utilitaires.`,
        de: `Im Reiter Fähigkeiten ${ICONS.skills} findest du Talente, die im Kampf eingesetzt und <b>auf die Aktionsleiste gezogen</b> werden können. Sie sind in offensive, defensive und unterstützende Fähigkeiten unterteilt.`,
        tr: `Yetenekler sekmesinde ${ICONS.skills} savaşta kullanılabilecek ve <b>eylem çubuğuna sürüklenebilecek</b> beceriler bulacaksın. Bunlar saldırı, savunma ve yardımcı yetenekler olarak ayrılır.`,
      },
      abilityDescription: {
        fr: `La description de chaque compétence indique ses propriétés essentielles : temps d’incantation, portée et effets.`,
        de: `Jede Fähigkeitsbeschreibung enthält ihre wichtigsten Eigenschaften: Wirkzeit, Reichweite und Effekte.`,
        tr: `Her yeteneğin açıklaması temel özelliklerini içerir: kullanım süresi, menzil ve etkiler.`,
      },
      patronGifts: {
        fr: `Dans l’onglet <b>« Dons du Patron »</b> ${ICONS.patronGifts}, vous trouverez des capacités spéciales qui nécessitent de la <b>Myrrhe</b>. Elles sont utilisées moins souvent, mais peuvent tout de même être utiles. En particulier <b>« Miséricorde »</b>, qui rend des points de vie. La myrrhe peut être achetée contre de l’or auprès des <b>marchands de myrrhe</b>. Vous pouvez les trouver dans presque toutes les zones et ils sont indiqués sur la carte par l’icône ${ICONS.myrrhMerchants}.`,
        de: `Im Reiter <b>„Patronatsgaben“</b> ${ICONS.patronGifts} findest du besondere Fähigkeiten, die <b>Myrrhe</b> erfordern. Sie werden seltener eingesetzt, können aber dennoch nützlich sein. Vor allem <b>„Gnade“</b>, die Gesundheit wiederherstellt. Myrrhe kann bei <b>Myrrhe-Händlern</b> für Gold gekauft werden. Du findest sie in fast jedem Gebiet; auf der Karte sind sie mit dem Symbol ${ICONS.myrrhMerchants} markiert.`,
        tr: `<b>“Patron Armağanları”</b> sekmesinde ${ICONS.patronGifts} <b>Mür</b> gerektiren özel yetenekler bulacaksın. Bunlar daha seyrek kullanılır, ancak yine de faydalı olabilir. Özellikle can yenileyen <b>“Merhamet”</b>. Mür, <b>Mür tüccarlarından</b> altın karşılığında satın alınabilir. Bu tüccarlar neredeyse her bölgede bulunur ve haritada ${ICONS.myrrhMerchants} simgesiyle işaretlenir.`,
      },
      actionBar: {
        fr: `Chaque joueur dispose d’une barre d’action. C’est là que vous placerez les capacités que vous utilisez le plus souvent : en combat, en voyage et lors d’affrontements contre de puissants ennemis.`,
        de: `Jeder Spieler verfügt über eine Aktionsleiste. Dort platzierst du die Fähigkeiten, die du am häufigsten verwendest: im Kampf, auf Reisen und bei Begegnungen mit mächtigen Feinden.`,
        tr: `Her oyuncunun bir eylem çubuğu vardır. En sık kullandığın yetenekleri burada yerleştireceksin: savaşta, seyahat ederken ve güçlü düşmanlarla karşılaşırken.`,
      },
      extraBar: {
        fr: `Certaines classes disposent d’une barre supplémentaire, qui peut afficher les ressources de classe, les familiers et leurs actions, ou les formes du Démoniste nécessaires en combat.`,
        de: `Einige Klassen besitzen eine zusätzliche Leiste, auf der Klassenressourcen, Begleiter und ihre Aktionen oder die im Kampf benötigten Formen des Dämonologen angezeigt werden können.`,
        tr: `Bazı sınıfların ek bir çubuğu vardır; bu çubuk sınıf kaynaklarını, evcil hayvanları ve onların eylemlerini ya da savaşta gereken Demonolog formlarını gösterebilir.`,
      },
      placeAbilities: {
        fr: `Pour placer des capacités sur la barre, ouvrez le Livre des compétences ${ICONS.talentBook} <span class="color-lyellow">(raccourci&nbsp;: <b>P</b>)</span>, sélectionnez l’onglet souhaité, puis faites glisser la capacité avec le <b>LMB</b> vers un emplacement pratique.`,
        de: `Um Fähigkeiten auf die Leiste zu setzen, öffne das Fähigkeitenbuch ${ICONS.talentBook} <span class="color-lyellow">(Taste:&nbsp;<b>P</b>)</span>, wähle den gewünschten Reiter aus und ziehe die Fähigkeit mit der <b>LMB</b> auf einen passenden Platz.`,
        tr: `Yetenekleri çubuğa yerleştirmek için Yetenek Kitabı’nı ${ICONS.talentBook} <span class="color-lyellow">(kısayol:&nbsp;<b>P</b>)</span> aç, istediğin sekmeyi seç ve yeteneği <b>LMB</b> ile uygun bir yuvaya sürükle.`,
      },
      rearrangeAbilities: {
        fr: `Vous pouvez réorganiser vos capacités à tout moment. Vous pouvez aussi personnaliser les raccourcis clavier dans le menu principal <b>« Contrôles »</b> <span class="color-lyellow">(raccourci&nbsp;: <b>Esc</b>)</span>. Vérifiez toutefois que la barre d’action est déverrouillée — cela est indiqué par l’icône ${ICONS.pin} dans l’angle inférieur gauche de la barre.`,
        de: `Du kannst Fähigkeiten jederzeit neu anordnen. Du kannst auch die Tastenbelegung im Hauptmenü <b>„Steuerung“</b> <span class="color-lyellow">(Taste:&nbsp;<b>Esc</b>)</span> anpassen. Achte jedoch darauf, dass die Aktionsleiste entsperrt ist — das wird durch das Symbol ${ICONS.pin} in der linken unteren Ecke der Leiste angezeigt.`,
        tr: `Yeteneklerini istediğin zaman yeniden düzenleyebilirsin. Ayrıca ana menüdeki <b>“Kontroller”</b> bölümünde <span class="color-lyellow">(kısayol:&nbsp;<b>Esc</b>)</span> tuş atamalarını özelleştirebilirsin. Ancak eylem çubuğunun kilidinin açık olduğundan emin ol — bu durum çubuğun sol alt köşesindeki ${ICONS.pin} simgesiyle gösterilir.`,
      },
      readyForNext: {
        fr: `Maintenant que vous connaissez votre arsenal, vous êtes prêt pour l’étape suivante.`,
        de: `Jetzt, da du dein Arsenal kennst, bist du für den nächsten Schritt bereit.`,
        tr: `Artık cephaneliğini tanıdığına göre bir sonraki adıma hazırsın.`,
      },
      firstBattle: {
        fr: `Votre premier véritable combat vous attend.`,
        de: `Dein erster echter Kampf liegt vor dir.`,
        tr: `Önünde ilk gerçek savaşın uzanıyor.`,
      },
    },
    "4.html": {
      title: {
        fr: "Guide Ark : Conseils finaux",
        de: "Ark-Leitfaden: Abschließende Hinweise",
        tr: "Ark Rehberi: Son Tavsiyeler",
      },
      intro: {
        fr: `Vous connaissez désormais les bases et avez eu un premier aperçu du fonctionnement du monde d’« Allods Online ». Il est temps de passer à l’étape suivante — et de découvrir tout ce qui attend un héros au-delà de Kvator.`,
        de: `Du kennst nun die Grundlagen und hast einen ersten Eindruck davon bekommen, wie die Welt von „Allods Online“ funktioniert. Jetzt ist es Zeit für den nächsten Schritt — und dafür, alles zu entdecken, was einen Helden jenseits von Kvator erwartet.`,
        tr: `Artık temel bilgileri öğrendin ve “Allods Online” dünyasının nasıl işlediğine dair ilk izlenimini edindin. Şimdi sıradaki adımı atma ve Kvator’un ötesinde bir kahramanı nelerin beklediğini keşfetme zamanı.`,
      },
      maxLevel: {
        fr: `Votre premier objectif est d’atteindre le <b class="color-lyellow">niveau maximum</b>, qui est actuellement de <b class="color-lyellow">115</b>. Vous pouvez y parvenir en terminant l’histoire sur Kadagan — le lieu principal de cette mise à jour. L’intrigue vous mènera jusqu’à sa conclusion — et à ce moment-là, les portes du contenu de haut niveau s’ouvriront devant vous.`,
        de: `Dein erstes Ziel ist es, die <b class="color-lyellow">Höchststufe</b> zu erreichen, die derzeit bei <b class="color-lyellow">115</b> liegt. Das schaffst du, indem du die Handlung auf Kadagan abschließt — dem Hauptgebiet dieses Updates. Die Geschichte führt dich bis zu ihrem Ende — und in diesem Moment öffnen sich dir die Tore zu den Inhalten der Endstufe.`,
        tr: `İlk hedefin, şu anda <b class="color-lyellow">115</b> olan <b class="color-lyellow">maksimum seviyeye</b> ulaşmak. Bunu, bu güncellemenin ana bölgesi olan Kadagan’daki hikâyeyi tamamlayarak başarabilirsin. Hikâye seni sonuna kadar götürecek ve o anda üst seviye içeriklerin kapıları önünde açılacak.`,
      },
      whatNext: {
        fr: `<b>Que vient-il ensuite ?</b>`,
        de: `<b>Was kommt als Nächstes?</b>`,
        tr: `<b>Sırada ne var?</b>`,
      },
      complexWorld: {
        fr: `Le monde d’« Allods Online » est plus complexe qu’il n’y paraît. Mais vous n’aurez pas à tout comprendre seul.`,
        de: `Die Welt von „Allods Online“ ist komplexer, als sie auf den ersten Blick erscheint. Aber du musst sie nicht allein durchschauen.`,
        tr: `“Allods Online” dünyası göründüğünden daha karmaşıktır. Ama her şeyi tek başına çözmek zorunda değilsin.`,
      },
      startEquipment: {
        fr: `Nous vous recommandons de commencer par <b>obtenir de l’équipement</b> — la base de la puissance de votre personnage. Vous serez confronté à des <a href="https://launcher-update.allods-developers.eu/static/comeback-guide-ark/pages/activities.html"><b>îles astrales</b></a>, à des quêtes quotidiennes, à des événements spéciaux et à la <b>forge de combat</b> — <a href="https://launcher-update.allods-developers.eu/static/comeback-guide-ark/pages/map.html"><b>l’Enclume</b></a>, où vous pouvez découvrir quelles ressources sont nécessaires pour améliorer votre équipement.`,
        de: `Wir empfehlen dir, mit dem <b>Sammeln von Ausrüstung</b> zu beginnen — der Grundlage für die Stärke deines Charakters. Dich erwarten <a href="https://launcher-update.allods-developers.eu/static/comeback-guide-ark/pages/activities.html"><b>Astralinseln</b></a>, tägliche Quests, besondere Ereignisse und die <b>Kampfschmiede</b> — der <a href="https://launcher-update.allods-developers.eu/static/comeback-guide-ark/pages/map.html"><b>Amboss</b></a>, wo du nachsehen kannst, welche Ressourcen für die Verbesserung deiner Ausrüstung nötig sind.`,
        tr: `Başlangıç olarak <b>ekipman edinmeni</b> öneririz — bu, karakterinin gücünün temelidir. Seni <a href="https://launcher-update.allods-developers.eu/static/comeback-guide-ark/pages/activities.html"><b>astral adalar</b></a>, günlük görevler, özel etkinlikler ve ekipmanını geliştirmek için hangi kaynakların gerektiğini öğrenebileceğin <b>savaş ocağı</b> — <a href="https://launcher-update.allods-developers.eu/static/comeback-guide-ark/pages/map.html"><b>Örs</b></a> bekliyor.`,
      },
      pvpEquipment: {
        fr: `Une partie de l’équipement peut aussi être obtenue dans les <a href="https://allods.ru/static/ingame/comeback-guide17/activities/index.html"><b>batailles joueur contre joueur</b></a>, et les matériaux nécessaires peuvent être achetés à l’<b>hôtel des ventes</b> auprès d’autres joueurs.`,
        de: `Ein Teil der Ausrüstung kann auch in <a href="https://allods.ru/static/ingame/comeback-guide17/activities/index.html"><b>Spieler-gegen-Spieler-Kämpfen</b></a> erhalten werden, und die benötigten Materialien lassen sich im <b>Auktionshaus</b> von anderen Spielern kaufen.`,
        tr: `Bazı ekipmanlar <a href="https://allods.ru/static/ingame/comeback-guide17/activities/index.html"><b>oyuncuya karşı oyuncu savaşlarında</b></a> da elde edilebilir; gerekli malzemeler ise diğer oyunculardan <b>müzayede evinde</b> satın alınabilir.`,
      },
      choiceTitle: {
        fr: `<b>Et pour finir — le choix vous appartient</b>`,
        de: `<b>Und am Ende — die Wahl liegt bei dir</b>`,
        tr: `<b>Ve son olarak — seçim senin</b>`,
      },
      noSinglePath: {
        fr: `Dans Sarnaut, il n’existe pas une seule voie « correcte ». Que vous vouliez conquérir des <b>aventures exigeantes</b>, combattre sur des <b>navires astraux</b>, bâtir votre <b>réputation</b> ou simplement collectionner de belles tenues — tout cela est possible.`,
        de: `In Sarnaut gibt es keinen einzigen „richtigen“ Weg. Ob du <b>anspruchsvolle Abenteuer</b> bestehen, auf <b>Astralschiffen</b> kämpfen, dir einen <b>Ruf</b> aufbauen oder einfach schöne Outfits sammeln willst — all das ist möglich.`,
        tr: `Sarnaut’ta tek bir “doğru” yol yoktur. İster <b>zorlu maceraları</b> fethetmek, ister <b>astral gemilerde</b> savaşmak, ister <b>itibar</b> inşa etmek ya da sadece güzel kıyafetler toplamak iste — bunların hepsi mümkündür.`,
      },
      nextSection: {
        fr: `Dans la section suivante du guide, vous trouverez <b>de courts articles couvrant les aspects clés du jeu</b>. Ils vous aideront à choisir la direction qui vous convient le mieux.`,
        de: `Im nächsten Abschnitt des Leitfadens findest du <b>kurze Artikel zu den wichtigsten Aspekten des Spiels</b>. Sie helfen dir dabei, die Richtung zu wählen, die am besten zu dir passt.`,
        tr: `Rehberin bir sonraki bölümünde <b>oyunun temel yönlerini ele alan kısa makaleler</b> bulacaksın. Bunlar sana en uygun yönü seçmende yardımcı olacak.`,
      },
      welcomeEnd: {
        fr: `Bienvenue dans le grand jeu. Tout ne fait que commencer.`,
        de: `Willkommen im großen Spiel. Alles fängt gerade erst an.`,
        tr: `Büyük oyuna hoş geldin. Her şey daha yeni başlıyor.`,
      },
    },
    "categories.html": {
      title: {
        fr: "Guide Ark : Catégories",
        de: "Ark-Leitfaden: Kategorien",
        tr: "Ark Rehberi: Kategoriler",
      },
      intro: {
        fr: "Choisissez le thème que vous souhaitez explorer ensuite.",
        de: "Wähle das Thema, das du als Nächstes erkunden möchtest.",
        tr: "Sıradaki olarak keşfetmek istediğin konuyu seç.",
      },
      storyTitle: {
        fr: "Histoire",
        de: "Geschichte",
        tr: "Hikâye",
      },
      storyDesc: {
        fr: "Ouvrez la lettre et percez les secrets de Zagorye",
        de: "Öffne den Brief und enthülle die Geheimnisse von Zagorye",
        tr: "Mektubu aç ve Zagorye’nin sırlarını ortaya çıkar",
      },
      worldSecretsTitle: {
        fr: "Secrets du monde",
        de: "Geheimnisse der Welt",
        tr: "Dünyanın Sırları",
      },
      worldSecretsDesc: {
        fr: "Le lore le plus important de Sarnaut",
        de: "Das wichtigste Hintergrundwissen über Sarnaut",
        tr: "Sarnaut’un en önemli öykü bilgileri",
      },
      guildTitle: {
        fr: "Guilde",
        de: "Gilde",
        tr: "Lonca",
      },
      guildDesc: {
        fr: "Devenez membre d’une fraternité unie",
        de: "Werde Teil einer geeinten Bruderschaft",
        tr: "Birleşik bir kardeşliğin parçası ol",
      },
      activitiesTitle: {
        fr: "Activités",
        de: "Aktivitäten",
        tr: "Etkinlikler",
      },
      activitiesDesc: {
        fr: "Trouvez votre aventure dans le monde",
        de: "Finde dein Abenteuer in der Welt",
        tr: "Dünyada kendi maceranı bul",
      },
      equipmentTitle: {
        fr: "Équipement",
        de: "Ausrüstung",
        tr: "Ekipman",
      },
      equipmentDesc: {
        fr: "Composez votre équipement parfait",
        de: "Stelle deine perfekte Ausrüstung zusammen",
        tr: "Mükemmel ekipmanını oluştur",
      },
      statsTitle: {
        fr: "Caractéristiques",
        de: "Werte",
        tr: "Özellikler",
      },
      statsDesc: {
        fr: "Personnalisez la puissance de votre personnage",
        de: "Passe die Stärke deines Charakters an",
        tr: "Karakterinin gücünü özelleştir",
      },
      equipmentUpgradesTitle: {
        fr: "Améliorations d’équipement",
        de: "Ausrüstungsaufwertungen",
        tr: "Ekipman Geliştirmeleri",
      },
      equipmentUpgradesDesc: {
        fr: "Un équipement plus puissant vous rend plus puissant",
        de: "Stärkere Ausrüstung macht dich stärker",
        tr: "Daha güçlü ekipman seni daha güçlü yapar",
      },
      dragonFormTitle: {
        fr: "Forme draconique",
        de: "Drachenform",
        tr: "Ejderha Formu",
      },
      dragonFormDesc: {
        fr: "Le pouvoir d’autres mondes entre vos mains",
        de: "Die Macht anderer Welten in deinen Händen",
        tr: "Başka dünyaların gücü ellerinde",
      },
      mapTitle: {
        fr: "Carte",
        de: "Karte",
        tr: "Harita",
      },
      mapDesc: {
        fr: "Naviguez dans Sarnaut en toute simplicité",
        de: "Navigiere mühelos durch Sarnaut",
        tr: "Sarnaut’ta kolayca yolunu bul",
      },
      seasonsLayersTitle: {
        fr: "Saisons et couches",
        de: "Saisons und Schichten",
        tr: "Sezonlar ve katmanlar",
      },
      seasonsLayersDesc: {
        fr: "Découvrez ce qui se cache dans les couches astrales",
        de: "Erfahre, was sich in den Astralschichten verbirgt",
        tr: "Astral katmanlarda nelerin gizlendiğini öğren",
      },
      classesTitle: {
        fr: "Classes",
        de: "Klassen",
        tr: "Sınıflar",
      },
      classesDesc: {
        fr: "Choisissez la classe qui vous correspond",
        de: "Wähle die Klasse, die zu dir passt",
        tr: "Sana en uygun sınıfı seç",
      },
      aspectsTitle: {
        fr: "Aspects",
        de: "Aspekte",
        tr: "Aspektler",
      },
      aspectsDesc: {
        fr: "Définissez votre rôle au combat",
        de: "Bestimme deine Rolle im Kampf",
        tr: "Savaştaki rolünü belirle",
      },
      dragonTearsTitle: {
        fr: "Larmes de dragon",
        de: "Drachentränen",
        tr: "Ejderha gözyaşları",
      },
      dragonTearsDesc: {
        fr: "Détails sur les aptitudes spéciales",
        de: "Details zu besonderen Fähigkeiten",
        tr: "Özel yetenekler hakkında ayrıntılar",
      },
      classChangeTitle: {
        fr: "Changement de classe",
        de: "Klassenwechsel",
        tr: "Sınıf değişimi",
      },
      classChangeDesc: {
        fr: "Ouvrez de nouvelles voies à votre personnage",
        de: "Eröffne deinem Charakter neue Wege",
        tr: "Karakterin için yeni yollar aç",
      },
      libraryTitle: {
        fr: "Bibliothèque",
        de: "Bibliothek",
        tr: "Kütüphane",
      },
      libraryDesc: {
        fr: "Découvrez davantage le monde de Sarnaut",
        de: "Lerne die Welt von Sarnaut besser kennen",
        tr: "Sarnaut dünyasını daha yakından tanı",
      },
    },
  };

  function normalizeLanguage(value) {
    if (!value) {
      return null;
    }

    const lowerValue = String(value).toLowerCase();
    if (SUPPORTED_LANGUAGES.includes(lowerValue)) {
      return lowerValue;
    }

    const shortValue = lowerValue.split("-")[0];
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

    const nextUrl = `${url.pathname}${url.search}${url.hash}`;
    window.history.replaceState({}, "", nextUrl);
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
      button.classList.toggle("is-active", button.dataset.lang === language);
      button.setAttribute("aria-pressed", button.dataset.lang === language ? "true" : "false");
    });
  }

  function initGuidePage() {
    const pageName = getPageName();
    const pageTranslations = GUIDE_TRANSLATIONS[pageName];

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
