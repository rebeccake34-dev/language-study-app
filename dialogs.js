// 情景对话。 @ 编号|标题|场景   A 对方说  B 你说   中文 = 西语 = 法语 = 日语（汉字后 [ ] 是读音）
window.DIALOGS = `
@ cafe|在咖啡馆|你进了一家咖啡馆，想喝点东西。
A 您好，想喝点什么？ = Hola, ¿qué desea tomar? = Bonjour, qu'est-ce que vous désirez ? = いらっしゃいませ。何[なに]になさいますか。
B 请给我一杯加奶咖啡。 = Un café con leche, por favor. = Un café au lait, s'il vous plaît. = カフェオレを一[ひと]つお願[ねが]いします。
A 要吃点什么吗？ = ¿Quiere algo de comer? = Vous voulez manger quelque chose ? = 何[なに]か召[め]し上[あ]がりますか。
B 好，一个牛角面包。 = Sí, un cruasán. = Oui, un croissant. = はい、クロワッサンを一[ひと]つください。
A 在这里用还是带走？ = ¿Para tomar aquí o para llevar? = Sur place ou à emporter ? = 店内[てんない]ですか、お持[も]ち帰[かえ]りですか。
B 在这里。一共多少钱？ = Para tomar aquí. ¿Cuánto es todo? = Sur place. Ça fait combien ? = 店内[てんない]で。全部[ぜんぶ]でいくらですか。

@ friend|认识新朋友|在语言交流活动上，有人和你打招呼。
A 你好！你叫什么名字？ = ¡Hola! ¿Cómo te llamas? = Salut ! Comment tu t'appelles ? = こんにちは。お名前[なまえ]は何[なん]ですか。
B 我叫丽贝卡，很高兴认识你。 = Me llamo Rebecca, mucho gusto. = Je m'appelle Rebecca, enchantée. = レベッカです。はじめまして。
A 你从哪里来？ = ¿De dónde eres? = Tu viens d'où ? = どちらから来[き]ましたか。
B 我是中国人，住在悉尼。 = Soy china, pero vivo en Sídney. = Je suis chinoise, mais j'habite à Sydney. = 中国人[ちゅうごくじん]ですが、シドニーに住[す]んでいます。
A 你说得真好！学了多久了？ = ¡Hablas muy bien! ¿Cuánto tiempo llevas estudiando? = Tu parles très bien ! Tu apprends depuis combien de temps ? = お上手[じょうず]ですね。どのくらい勉強[べんきょう]していますか。
B 谢谢，学了六个月。 = Gracias, llevo seis meses. = Merci, j'apprends depuis six mois. = ありがとうございます。六[ろっ]か月[げつ]です。

@ way|问路|你在街上找地铁站。
B 不好意思，地铁站在哪里？ = Perdone, ¿dónde está la estación de metro? = Excusez-moi, où est la station de métro ? = すみません、地下鉄[ちかてつ]の駅[えき]はどこですか。
A 一直走，到红绿灯左转。 = Siga todo recto y, en el semáforo, gire a la izquierda. = Allez tout droit et, au feu, tournez à gauche. = まっすぐ行[い]って、信号[しんごう]を左[ひだり]に曲[ま]がってください。
B 离这里远吗？ = ¿Está lejos de aquí? = C'est loin d'ici ? = ここから遠[とお]いですか。
A 不远，走路大约五分钟。 = No, está a unos cinco minutos a pie. = Non, c'est à environ cinq minutes à pied. = いいえ、歩[ある]いて五分[ごふん]くらいです。
B 非常感谢！ = ¡Muchísimas gracias! = Merci infiniment ! = どうもありがとうございます。
A 不客气，祝你今天愉快。 = De nada, que tenga un buen día. = Je vous en prie, bonne journée. = いいえ、お気[き]をつけて。

@ hotel|入住酒店|你到了酒店前台。
B 晚上好，我订了房间。 = Buenas noches, tengo una reserva. = Bonsoir, j'ai une réservation. = こんばんは。予約[よやく]しているんですが。
A 请问是什么名字？ = ¿A qué nombre, por favor? = À quel nom, s'il vous plaît ? = お名前[なまえ]をお願[ねが]いします。
B 姓王，住三晚。 = A nombre de Wang, para tres noches. = Au nom de Wang, pour trois nuits. = ワンです。三泊[さんぱく]です。
A 请出示护照。您的房间在四楼。 = Su pasaporte, por favor. Su habitación está en el cuarto piso. = Votre passeport, s'il vous plaît. Votre chambre est au quatrième étage. = パスポートをお願[ねが]いします。お部屋[へや]は四階[よんかい]です。
B 包含早餐吗？ = ¿El desayuno está incluido? = Le petit déjeuner est compris ? = 朝食[ちょうしょく]は付[つ]いていますか。
A 包含，七点到十点。 = Sí, de siete a diez. = Oui, de sept heures à dix heures. = はい、七時[しちじ]から十時[じゅうじ]までです。

@ shoes|买鞋|你在鞋店看中一双鞋。
A 需要帮忙吗？ = ¿Le puedo ayudar? = Je peux vous aider ? = 何[なに]かお探[さが]しですか。
B 想试一下这双，三十八码。 = Quiero probarme estos, en el número treinta y ocho. = Je voudrais essayer celles-ci, en trente-huit. = これの二十四[にじゅうよん]センチを履[は]いてみたいです。
A 给您。合适吗？ = Aquí tiene. ¿Le quedan bien? = Voilà. Elles vous vont ? = どうぞ。いかがですか。
B 有点小，有大一号的吗？ = Me quedan pequeños. ¿Tiene un número más? = Elles sont un peu petites. Vous avez la pointure au-dessus ? = 少[すこ]し小[ちい]さいです。もう少[すこ]し大[おお]きいのはありますか。
A 有，这双现在打八折。 = Sí, y ahora tienen un veinte por ciento de descuento. = Oui, et elles sont à moins vingt pour cent. = はい、ございます。今[いま]二割引[にわりびき]です。
B 太好了，我买了。可以刷卡吗？ = Perfecto, me los llevo. ¿Puedo pagar con tarjeta? = Parfait, je les prends. Je peux payer par carte ? = じゃあ、これをください。カードで払[はら]えますか。

@ train|买火车票|你在车站售票处。
B 我要一张明天去海边的票。 = Quiero un billete para la playa para mañana. = Je voudrais un billet pour la plage pour demain. = 明日[あした]、海[うみ]へ行[い]く切符[きっぷ]をください。
A 单程还是往返？ = ¿Solo ida o ida y vuelta? = Aller simple ou aller-retour ? = 片道[かたみち]ですか、往復[おうふく]ですか。
B 往返。要换车吗？ = Ida y vuelta. ¿Hay que hacer transbordo? = Aller-retour. Il faut changer de train ? = 往復[おうふく]です。乗[の]り換[か]えはありますか。
A 不用，是直达的。 = No, es directo. = Non, c'est direct. = いいえ、直通[ちょくつう]です。
B 从几号站台出发？ = ¿De qué andén sale? = Il part de quel quai ? = 何番[なんばん]ホームから出[で]ますか。
A 三号站台，九点十五分。 = Del andén tres, a las nueve y cuarto. = Du quai trois, à neuf heures et quart. = 三番[さんばん]ホーム、九時[くじ]十五分[じゅうごふん]です。

@ doctor|看医生|你不舒服，去看医生。
A 您哪里不舒服？ = ¿Qué le pasa? = Qu'est-ce qui ne va pas ? = どうしましたか。
B 我头疼，还发烧。 = Me duele la cabeza y tengo fiebre. = J'ai mal à la tête et j'ai de la fièvre. = 頭[あたま]が痛[いた]くて、熱[ねつ]があります。
A 从什么时候开始的？ = ¿Desde cuándo? = Depuis quand ? = いつからですか。
B 从前天开始。 = Desde anteayer. = Depuis avant-hier. = おとといからです。
A 您对什么药过敏吗？ = ¿Es alérgica a algún medicamento? = Vous êtes allergique à un médicament ? = 薬[くすり]のアレルギーはありますか。
B 没有，不过敏。 = No, a ninguno. = Non, à aucun. = いいえ、ありません。
A 您需要多休息，多喝水。 = Tiene que descansar y beber mucha agua. = Il faut vous reposer et boire beaucoup d'eau. = ゆっくり休[やす]んで、水[みず]をたくさん飲[の]んでください。

@ plan|约朋友|朋友打电话约你周末见面。
A 星期六想去看电影吗？ = ¿Quieres ir al cine el sábado? = Tu veux aller au cinéma samedi ? = 土曜日[どようび]、映画[えいが]を見[み]に行[い]きませんか。
B 星期六不行，我要上班。 = El sábado no puedo, tengo que trabajar. = Samedi, je ne peux pas, je dois travailler. = 土曜日[どようび]はちょっと……仕事[しごと]があるんです。
A 那星期天呢？ = ¿Y el domingo? = Et dimanche ? = じゃあ、日曜日[にちようび]はどうですか。
B 星期天可以，几点见？ = El domingo sí. ¿A qué hora quedamos? = Dimanche, ça marche. On se retrouve à quelle heure ? = 日曜日[にちようび]なら大丈夫[だいじょうぶ]です。何時[なんじ]に会[あ]いましょうか。
A 五点在电影院门口见？ = ¿A las cinco en la puerta del cine? = À cinq heures devant le cinéma ? = 五時[ごじ]に映画館[えいがかん]の前[まえ]でどうですか。
B 好的，到时见！ = Vale, ¡nos vemos allí! = D'accord, à dimanche ! = いいですね。じゃあ、また。

@ luggage|行李丢了|你在机场没等到行李箱。
B 您好，我的行李箱没有到。 = Hola, mi maleta no ha llegado. = Bonjour, ma valise n'est pas arrivée. = すみません、スーツケースが出[で]てこないんですが。
A 您坐的是哪个航班？ = ¿En qué vuelo ha venido? = Vous étiez sur quel vol ? = どの便[びん]でいらっしゃいましたか。
B 从悉尼来的航班，这是我的登机牌。 = En el vuelo de Sídney. Aquí está mi tarjeta de embarque. = Sur le vol de Sydney. Voici ma carte d'embarquement. = シドニーからの便[びん]です。これが搭乗券[とうじょうけん]です。
A 行李箱是什么样的？ = ¿Cómo es la maleta? = Comment est votre valise ? = どんなスーツケースですか。
B 蓝色的，很大，有一条红带子。 = Es azul, grande y tiene una cinta roja. = Elle est bleue, grande, avec un ruban rouge. = 青[あお]くて大[おお]きくて、赤[あか]いリボンが付[つ]いています。
A 请填这张表，我们找到后给您打电话。 = Rellene este formulario. La llamaremos cuando la encontremos. = Remplissez ce formulaire. Nous vous appellerons quand nous l'aurons trouvée. = この用紙[ようし]に記入[きにゅう]してください。見[み]つかったらお電話[でんわ]します。

@ job|求职面试|你去应聘一份店员工作。
A 请介绍一下自己。 = Hábleme un poco de usted. = Parlez-moi un peu de vous. = 自己紹介[じこしょうかい]をお願[ねが]いします。
B 我在一家鞋店工作了两年。 = He trabajado dos años en una zapatería. = J'ai travaillé deux ans dans un magasin de chaussures. = 靴屋[くつや]で二年間[にねんかん]働[はたら]きました。
A 您为什么想在这里工作？ = ¿Por qué quiere trabajar aquí? = Pourquoi voulez-vous travailler ici ? = どうしてここで働[はたら]きたいですか。
B 因为我喜欢和顾客打交道。 = Porque me gusta tratar con los clientes. = Parce que j'aime le contact avec les clients. = お客[きゃく]さんと話[はな]すのが好[す]きだからです。
A 您会说哪些语言？ = ¿Qué idiomas habla? = Quelles langues parlez-vous ? = 何語[なにご]が話[はな]せますか。
B 中文和英语，正在学第三门。 = Chino e inglés, y estoy aprendiendo otro. = Le chinois et l'anglais, et j'en apprends une autre. = 中国語[ちゅうごくご]と英語[えいご]です。今[いま]もう一[ひと]つ勉強[べんきょう]しています。
A 什么时候可以开始上班？ = ¿Cuándo puede empezar? = Quand pouvez-vous commencer ? = いつから働[はたら]けますか。
B 下周一就可以。 = El próximo lunes. = Lundi prochain. = 来週[らいしゅう]の月曜日[げつようび]から働[はたら]けます。
`;
