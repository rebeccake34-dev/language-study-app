// 基础和进阶单词，三门语言共用一张表。
// # 中文标题|西语|法语|日语    中文;英文;西语;法语;日语（:m :f 标词性）    > 中文 = 西语 = 法语 = 日语
window.MORE_WORDS = `
# 天气|El tiempo que hace|La météo|天気[てんき]
天气;weather;el tiempo;la météo;天気[てんき]
太阳;sun;el sol;le soleil;太陽[たいよう]
雨;rain;la lluvia;la pluie;雨[あめ]
雪;snow;la nieve;la neige;雪[ゆき]
风;wind;el viento;le vent;風[かぜ]
云;cloud;la nube;le nuage;雲[くも]
暴风雨;storm;la tormenta;la tempête;嵐[あらし]
雾;fog;la niebla;le brouillard;霧[きり]
热的;hot;caliente;chaud;暑[あつ]い
冷的;cold;frío;froid;寒[さむ]い
雨伞;umbrella;el paraguas;le parapluie;傘[かさ]
气温;temperature;la temperatura;la température;気温[きおん]
> 今天很冷。 = Hoy hace mucho frío. = Il fait très froid aujourd'hui. = 今日[きょう] は とても 寒い[さむい] です。
> 明天会下雨。 = Mañana va a llover. = Demain, il va pleuvoir. = 明日[あした] は 雨[あめ] が 降ります[ふります]。
> 别忘了带伞。 = No olvides el paraguas. = N'oublie pas ton parapluie. = 傘[かさ] を 忘れないで[わすれないで] ください。

# 月份|Los meses|Les mois|月[つき]
一月;January;enero;janvier;一月[いちがつ]
二月;February;febrero;février;二月[にがつ]
三月;March;marzo;mars;三月[さんがつ]
四月;April;abril;avril;四月[しがつ]
五月;May;mayo;mai;五月[ごがつ]
六月;June;junio;juin;六月[ろくがつ]
七月;July;julio;juillet;七月[しちがつ]
八月;August;agosto;août;八月[はちがつ]
九月;September;septiembre;septembre;九月[くがつ]
十月;October;octubre;octobre;十月[じゅうがつ]
十一月;November;noviembre;novembre;十一月[じゅういちがつ]
十二月;December;diciembre;décembre;十二月[じゅうにがつ]
> 我的生日在十月。 = Mi cumpleaños es en octubre. = Mon anniversaire est en octobre. = 私[わたし] の 誕生日[たんじょうび] は 十月[じゅうがつ] です。
> 八月我们休假。 = En agosto vamos de vacaciones. = En août, nous partons en vacances. = 八月[はちがつ] に 休み[やすみ] を 取ります[とります]。
> 一年有十二个月。 = Un año tiene doce meses. = Une année a douze mois. = 一年[いちねん] は 十二か月[じゅうにかげつ] です。

# 季节和自然|La naturaleza|La nature|自然[しぜん]
春天;spring;la primavera;le printemps;春[はる]
夏天;summer;el verano;l'été:m;夏[なつ]
秋天;autumn;el otoño;l'automne:m;秋[あき]
冬天;winter;el invierno;l'hiver:m;冬[ふゆ]
山;mountain;la montaña;la montagne;山[やま]
河;river;el río;la rivière;川[かわ]
湖;lake;el lago;le lac;湖[みずうみ]
森林;forest;el bosque;la forêt;森[もり]
树;tree;el árbol;l'arbre:m;木[き]
花;flower;la flor;la fleur;花[はな]
天空;sky;el cielo;le ciel;空[そら]
星星;star;la estrella;l'étoile:f;星[ほし]
> 我最喜欢的季节是春天。 = Mi estación favorita es la primavera. = Ma saison préférée est le printemps. = 一番[いちばん] 好きな[すきな] 季節[きせつ] は 春[はる] です。
> 花园里有很多花。 = Hay muchas flores en el jardín. = Il y a beaucoup de fleurs dans le jardin. = 庭[にわ] に 花[はな] が たくさん あります。
> 夜里能看见星星。 = Por la noche se ven las estrellas. = La nuit, on voit les étoiles. = 夜[よる] は 星[ほし] が 見えます[みえます]。

# 身体|El cuerpo|Le corps|体[からだ]
眼睛;eye;el ojo;l'œil:m;目[め]
耳朵;ear;la oreja;l'oreille:f;耳[みみ]
鼻子;nose;la nariz;le nez;鼻[はな]
嘴;mouth;la boca;la bouche;口[くち]
牙齿;tooth;el diente;la dent;歯[は]
脸;face;la cara;le visage;顔[かお]
头发;hair;el pelo;les cheveux:m;髪[かみ]
脖子;neck;el cuello;le cou;首[くび]
手臂;arm;el brazo;le bras;腕[うで]
腿;leg;la pierna;la jambe;足[あし]
背;back;la espalda;le dos;背中[せなか]
心脏;heart;el corazón;le cœur;心臓[しんぞう]
> 她的眼睛是黑色的。 = Ella tiene los ojos negros. = Elle a les yeux noirs. = 彼女[かのじょ] の 目[め] は 黒い[くろい] です。
> 我背疼。 = Me duele la espalda. = J'ai mal au dos. = 背中[せなか] が 痛い[いたい] です。
> 饭前要洗手。 = Lávate las manos antes de comer. = Lave-toi les mains avant de manger. = 食事[しょくじ] の 前[まえ] に 手[て] を 洗います[あらいます]。

# 看病|La salud|La santé|病院[びょういん]
医生;doctor;el médico;le médecin;医者[いしゃ]
医院;hospital;el hospital;l'hôpital:m;病院[びょういん]
药店;pharmacy;la farmacia;la pharmacie;薬局[やっきょく]
药;medicine;la medicina;le médicament;薬[くすり]
发烧;fever;la fiebre;la fièvre;熱[ねつ]
感冒;cold;el resfriado;le rhume;風邪[かぜ]
咳嗽;cough;la tos;la toux;咳[せき]
疼痛;pain;el dolor;la douleur;痛[いた]み
过敏;allergy;la alergia;l'allergie:f;アレルギー
健康;health;la salud;la santé;健康[けんこう]
急诊;emergency room;las urgencias:f;les urgences:f;救急[きゅうきゅう]
休息;to rest;descansar;se reposer;休[やす]む
> 我想看医生。 = Necesito ver a un médico. = J'ai besoin de voir un médecin. = 医者[いしゃ] に 診て[みて] もらいたい です。
> 附近有药店吗？ = ¿Hay una farmacia cerca? = Y a-t-il une pharmacie près d'ici ? = 近く[ちかく] に 薬局[やっきょく] は あります か。
> 我发烧，还咳嗽。 = Tengo fiebre y tos. = J'ai de la fièvre et je tousse. = 熱[ねつ] が あって 咳[せき] が 出ます[でます]。

# 衣服|La ropa|Les vêtements|服[ふく]
连衣裙;dress;el vestido;la robe;ワンピース
裙子;skirt;la falda;la jupe;スカート
大衣;coat;el abrigo;le manteau;コート
夹克;jacket;la chaqueta;la veste;ジャケット
毛衣;sweater;el jersey;le pull;セーター
袜子;sock;el calcetín;la chaussette;靴下[くつした]
帽子;hat;el sombrero;le chapeau;帽子[ぼうし]
围巾;scarf;la bufanda;l'écharpe:f;マフラー
靴子;boot;la bota;la botte;ブーツ
眼镜;glasses;las gafas:f;les lunettes:f;眼鏡[めがね]
手表;watch;el reloj;la montre;腕時計[うでどけい]
试穿;to try on;probarse;essayer;試着[しちゃく]する
> 我可以试穿吗？ = ¿Me lo puedo probar? = Je peux l'essayer ? = 試着[しちゃく] して も いい です か。
> 这件大衣太大了。 = Este abrigo es demasiado grande. = Ce manteau est trop grand. = この コート は 大きすぎます[おおきすぎます]。
> 我在找冬天穿的靴子。 = Busco botas para el invierno. = Je cherche des bottes pour l'hiver. = 冬[ふゆ] の ブーツ を 探しています[さがしています]。

# 房子|La casa|La maison|家[いえ]
房子;house;la casa;la maison;家[いえ]
公寓;apartment;el apartamento;l'appartement:m;アパート
房间;room;la habitación;la chambre;部屋[へや]
客厅;living room;el salón;le salon;リビング
厨房;kitchen;la cocina;la cuisine;台所[だいどころ]
浴室;bathroom;el cuarto de baño;la salle de bains;お風呂[ふろ]
花园;garden;el jardín;le jardin;庭[にわ]
门;door;la puerta;la porte;ドア
窗户;window;la ventana;la fenêtre;窓[まど]
楼梯;stairs;la escalera;l'escalier:m;階段[かいだん]
墙;wall;la pared;le mur;壁[かべ]
钥匙;key;la llave;la clé;鍵[かぎ]
> 我的公寓有两个房间。 = Mi apartamento tiene dos habitaciones. = Mon appartement a deux chambres. = 私[わたし] の アパート は 部屋[へや] が 二つ[ふたつ] あります。
> 请关门。 = Cierra la puerta, por favor. = Ferme la porte, s'il te plaît. = ドア を 閉めて[しめて] ください。
> 我找不到钥匙。 = No encuentro mis llaves. = Je ne trouve pas mes clés. = 鍵[かぎ] が 見つかりません[みつかりません]。

# 家具电器|Los muebles|Les meubles|家具[かぐ]
床;bed;la cama;le lit;ベッド
椅子;chair;la silla;la chaise;椅子[いす]
沙发;sofa;el sofá;le canapé;ソファ
灯;lamp;la lámpara;la lampe;ランプ
镜子;mirror;el espejo;le miroir;鏡[かがみ]
衣柜;wardrobe;el armario;l'armoire:f;クローゼット
电视;television;la televisión;la télévision;テレビ
冰箱;fridge;la nevera;le frigo;冷蔵庫[れいぞうこ]
洗衣机;washing machine;la lavadora;la machine à laver;洗濯機[せんたくき]
空调;air conditioning;el aire acondicionado;la climatisation;エアコン
毛巾;towel;la toalla;la serviette;タオル
枕头;pillow;la almohada;l'oreiller:m;枕[まくら]
> 这个沙发很舒服。 = Este sofá es muy cómodo. = Ce canapé est très confortable. = この ソファ は とても 楽[らく] です。
> 牛奶在冰箱里。 = La leche está en la nevera. = Le lait est dans le frigo. = 牛乳[ぎゅうにゅう] は 冷蔵庫[れいぞうこ] に あります。
> 空调坏了。 = El aire acondicionado no funciona. = La climatisation ne marche pas. = エアコン が 壊れています[こわれています]。

# 厨房和餐桌|En la cocina|À table|食卓[しょくたく]
刀;knife;el cuchillo;le couteau;ナイフ
叉子;fork;el tenedor;la fourchette;フォーク
勺子;spoon;la cuchara;la cuillère;スプーン
筷子;chopsticks;los palillos:m;les baguettes:f;箸[はし]
碗;bowl;el bol;le bol;茶碗[ちゃわん]
瓶子;bottle;la botella;la bouteille;瓶[びん]
盐;salt;la sal;le sel;塩[しお]
糖;sugar;el azúcar;le sucre;砂糖[さとう]
油;oil;el aceite;l'huile:f;油[あぶら]
胡椒;pepper;la pimienta;le poivre;胡椒[こしょう]
汤;soup;la sopa;la soupe;スープ
早餐;breakfast;el desayuno;le petit déjeuner;朝[あさ]ご飯[はん]
> 请把盐递给我。 = Pásame la sal, por favor. = Passe-moi le sel, s'il te plaît. = 塩[しお] を 取って[とって] ください。
> 我喝咖啡不加糖。 = Tomo el café sin azúcar. = Je bois mon café sans sucre. = コーヒー に 砂糖[さとう] を 入れません[いれません]。
> 早餐几点开始？ = ¿A qué hora es el desayuno? = À quelle heure est le petit déjeuner ? = 朝ご飯[あさごはん] は 何時[なんじ] から です か。

# 水果和蔬菜|En el mercado|Au marché|果物[くだもの]と野菜[やさい]
苹果;apple;la manzana;la pomme;りんご
香蕉;banana;el plátano;la banane;バナナ
橙子;orange;la naranja;l'orange:f;オレンジ
草莓;strawberry;la fresa;la fraise;いちご
葡萄;grape;la uva;le raisin;ぶどう
柠檬;lemon;el limón;le citron;レモン
番茄;tomato;el tomate;la tomate;トマト
土豆;potato;la patata;la pomme de terre;じゃがいも
胡萝卜;carrot;la zanahoria;la carotte;にんじん
洋葱;onion;la cebolla;l'oignon:m;玉[たま]ねぎ
蘑菇;mushroom;el champiñón;le champignon;きのこ
奶酪;cheese;el queso;le fromage;チーズ
> 一公斤苹果多少钱？ = ¿Cuánto cuesta un kilo de manzanas? = Combien coûte un kilo de pommes ? = りんご は 一キロ[いちキロ] いくら です か。
> 我不喜欢洋葱。 = No me gusta la cebolla. = Je n'aime pas les oignons. = 玉ねぎ[たまねぎ] は 好き[すき] じゃありません。
> 这些草莓很甜。 = Estas fresas son muy dulces. = Ces fraises sont très sucrées. = この いちご は とても 甘い[あまい] です。

# 性格|El carácter|Le caractère|性格[せいかく]
年轻的;young;joven;jeune;若[わか]い
漂亮的;beautiful;bonito;beau;きれい
聪明的;intelligent;inteligente;intelligent;頭[あたま]がいい
友善的;kind;amable;gentil;親切[しんせつ]
有趣的;funny;divertido;drôle;面白[おもしろ]い
害羞的;shy;tímido;timide;恥[は]ずかしがり屋[や]
懒惰的;lazy;perezoso;paresseux;怠[なま]け者[もの]
勤奋的;hard-working;trabajador;travailleur;真面目[まじめ]
安静的;calm, quiet;tranquilo;calme;静[しず]か
严格的;strict;estricto;strict;厳[きび]しい
强壮的;strong;fuerte;fort;強[つよ]い
诚实的;honest;honesto;honnête;正直[しょうじき]
> 我哥哥比我高。 = Mi hermano es más alto que yo. = Mon frère est plus grand que moi. = 兄[あに] は 私[わたし] より 背[せ] が 高い[たかい] です。
> 她又友善又聪明。 = Ella es amable e inteligente. = Elle est gentille et intelligente. = 彼女[かのじょ] は 親切[しんせつ] で 頭[あたま] が いい です。
> 我们的老师很严格。 = Nuestra profesora es muy estricta. = Notre professeure est très stricte. = 私たち[わたしたち] の 先生[せんせい] は とても 厳しい[きびしい] です。

# 心情|Las emociones|Les émotions|感情[かんじょう]
生气;to get angry;enfadarse;se fâcher;怒[おこ]る
哭;to cry;llorar;pleurer;泣[な]く
笑;to laugh;reír;rire;笑[わら]う
担心;to worry;preocuparse;s'inquiéter;心配[しんぱい]する
害怕;to be afraid;tener miedo;avoir peur;怖[こわ]い
难过的;sad;triste;triste;悲[かな]しい
孤单的;lonely;solitario;seul;寂[さび]しい
紧张的;nervous;nervioso;nerveux;緊張[きんちょう]する
幸福的;happy;feliz;heureux;幸[しあわ]せ
无聊的;boring;aburrido;ennuyeux;つまらない
惊讶;to be surprised;sorprenderse;être surpris;驚[おどろ]く
希望;hope;la esperanza;l'espoir:m;希望[きぼう]
> 别担心那件事。 = No te preocupes por eso. = Ne t'inquiète pas pour ça. = その こと は 心配しないで[しんぱいしないで] ください。
> 你为什么哭？ = ¿Por qué estás llorando? = Pourquoi est-ce que tu pleures ? = どうして 泣いている[ないている] の です か。
> 考试前我很紧张。（女性说） = Estoy nerviosa antes del examen. = Je suis nerveuse avant l'examen. = 試験[しけん] の 前[まえ] は 緊張します[きんちょうします]。

# 职业|Las profesiones|Les métiers|職業[しょくぎょう]
护士;nurse;la enfermera;l'infirmière:f;看護師[かんごし]
厨师;cook;el cocinero;le cuisinier;料理人[りょうりにん]
司机;driver;el conductor;le chauffeur;運転手[うんてんしゅ]
警察;police officer;el policía;le policier;警察官[けいさつかん]
律师;lawyer;el abogado;l'avocat:m;弁護士[べんごし]
工程师;engineer;el ingeniero;l'ingénieur:m;エンジニア
记者;journalist;el periodista;le journaliste;記者[きしゃ]
演员;actor;el actor;l'acteur:m;俳優[はいゆう]
作家;writer;el escritor;l'écrivain:m;作家[さっか]
画家;painter;el pintor;le peintre;画家[がか]
售货员;sales assistant;el vendedor;le vendeur;販売員[はんばいいん]
上司;boss;el jefe;le patron;上司[じょうし]
> 你做什么工作？ = ¿A qué te dedicas? = Qu'est-ce que tu fais dans la vie ? = お仕事[おしごと] は 何[なん] です か。
> 我想当工程师。（女性说） = Yo quiero ser ingeniera. = Je veux être ingénieure. = 私[わたし] は エンジニア に なりたい です。
> 我上司今天不在。 = Mi jefe no está hoy. = Mon patron n'est pas là aujourd'hui. = 上司[じょうし] は 今日[きょう] いません。

# 学校|La escuela|L'école|学校[がっこう]
学校;school;la escuela;l'école:f;学校[がっこう]
大学;university;la universidad;l'université:f;大学[だいがく]
教室;classroom;el aula:f;la salle de classe;教室[きょうしつ]
考试;exam;el examen;l'examen:m;試験[しけん]
作业;homework;los deberes:m;les devoirs:m;宿題[しゅくだい]
提问;question;la pregunta;la question;質問[しつもん]
答案;answer;la respuesta;la réponse;答[こた]え
词典;dictionary;el diccionario;le dictionnaire;辞書[じしょ]
笔记本;notebook;el cuaderno;le cahier;ノート
铅笔;pencil;el lápiz;le crayon;鉛筆[えんぴつ]
解释;to explain;explicar;expliquer;説明[せつめい]する
忘记;to forget;olvidar;oublier;忘[わす]れる
> 老师，我有个问题。 = Profesora, tengo una pregunta. = Madame, j'ai une question. = 先生[せんせい]、 質問[しつもん] が あります。
> 请再解释一遍。 = ¿Me lo puede explicar otra vez? = Vous pouvez me l'expliquer encore une fois ? = もう 一度[いちど] 説明して[せつめいして] ください。
> 我还没做作业。 = Todavía no he hecho los deberes. = Je n'ai pas encore fait mes devoirs. = まだ 宿題[しゅくだい] を していません。

# 办公室|La oficina|Au bureau|オフィス
办公室;office;la oficina;le bureau;オフィス
会议;meeting;la reunión;la réunion;会議[かいぎ]
同事;colleague;el compañero;le collègue;同僚[どうりょう]
电脑;computer;el ordenador;l'ordinateur:m;パソコン
打印机;printer;la impresora;l'imprimante:f;プリンター
邮件;email;el correo;le mail;メール
文件;document;el documento;le document;書類[しょるい]
电话;telephone;el teléfono;le téléphone;電話[でんわ]
顾客;customer;el cliente;le client;お客[きゃく]さん
项目;project;el proyecto;le projet;プロジェクト
工资;salary;el sueldo;le salaire;給料[きゅうりょう]
结束;to finish;terminar;terminer;終[お]わる
> 会议三点开始。 = La reunión empieza a las tres. = La réunion commence à trois heures. = 会議[かいぎ] は 三時[さんじ] に 始まります[はじまります]。
> 我晚点给你发邮件。 = Te envío un correo más tarde. = Je t'envoie un mail plus tard. = 後で[あとで] メール を 送ります[おくります]。
> 我的电脑坏了。 = Mi ordenador no funciona. = Mon ordinateur ne marche pas. = 私[わたし] の パソコン が 動きません[うごきません]。

# 爱好|El tiempo libre|Les loisirs|趣味[しゅみ]
画画;to paint;pintar;peindre;絵[え]を描[か]く
唱歌;to sing;cantar;chanter;歌[うた]う
摄影;photography;la fotografía;la photographie;撮影[さつえい]
做饭;to cook;cocinar;cuisiner;料理[りょうり]する
去旅行;to travel;viajar;voyager;旅行[りょこう]する
游戏;game;el juego;le jeu;ゲーム
吉他;guitar;la guitarra;la guitare;ギター
钢琴;piano;el piano;le piano;ピアノ
小说;novel;la novela;le roman;小説[しょうせつ]
歌曲;song;la canción;la chanson;歌[うた]
空闲时间;free time;el tiempo libre;le temps libre;暇[ひま]
散步;to go for a walk;pasear;se promener;散歩[さんぽ]する
> 空闲时我喜欢画画。 = En mi tiempo libre me gusta pintar. = Pendant mon temps libre, j'aime peindre. = 暇な[ひまな] 時[とき] に 絵[え] を 描きます[かきます]。
> 你会弹吉他吗？ = ¿Sabes tocar la guitarra? = Tu sais jouer de la guitare ? = ギター を 弾く[ひく] こと が できます か。
> 我们每个星期天散步。 = Paseamos todos los domingos. = Nous nous promenons tous les dimanches. = 毎週[まいしゅう] 日曜日[にちようび] に 散歩します[さんぽします]。

# 运动|El deporte|Le sport|スポーツ
足球;football;el fútbol;le football;サッカー
篮球;basketball;el baloncesto;le basket;バスケットボール
网球;tennis;el tenis;le tennis;テニス
游泳;to swim;nadar;nager;泳[およ]ぐ
跑步;to run;correr;courir;走[はし]る
瑜伽;yoga;el yoga;le yoga;ヨガ
健身房;gym;el gimnasio;la salle de sport;ジム
自行车;bicycle;la bicicleta;le vélo;自転車[じてんしゃ]
比赛;match;el partido;le match;試合[しあい]
球队;team;el equipo;l'équipe:f;チーム
赢;to win;ganar;gagner;勝[か]つ
输;to lose;perder;perdre;負[ま]ける
> 我每周去两次健身房。 = Voy al gimnasio dos veces por semana. = Je vais à la salle de sport deux fois par semaine. = 週[しゅう] に 二回[にかい] ジム に 行きます[いきます]。
> 我们队赢了比赛。 = Nuestro equipo ganó el partido. = Notre équipe a gagné le match. = 私たち[わたしたち] の チーム が 試合[しあい] に 勝ちました[かちました]。
> 我每天早上在公园跑步。 = Corro en el parque todas las mañanas. = Je cours au parc tous les matins. = 毎朝[まいあさ] 公園[こうえん] を 走ります[はしります]。

# 动物|Los animales|Les animaux|動物[どうぶつ]
狗;dog;el perro;le chien;犬[いぬ]
鸟;bird;el pájaro;l'oiseau:m;鳥[とり]
马;horse;el caballo;le cheval;馬[うま]
牛;cow;la vaca;la vache;牛[うし]
猪;pig;el cerdo;le cochon;豚[ぶた]
羊;sheep;la oveja;le mouton;羊[ひつじ]
兔子;rabbit;el conejo;le lapin;うさぎ
老虎;tiger;el tigre;le tigre;虎[とら]
熊;bear;el oso;l'ours:m;熊[くま]
猴子;monkey;el mono;le singe;猿[さる]
大象;elephant;el elefante;l'éléphant:m;象[ぞう]
动物;animal;el animal;l'animal:m;動物[どうぶつ]
> 你有宠物吗？ = ¿Tienes alguna mascota? = Tu as un animal de compagnie ? = ペット を 飼っています[かっています] か。
> 那只狗很可爱。 = Ese perro es muy bonito. = Ce chien est très mignon. = あの 犬[いぬ] は とても かわいい です。
> 鸟在树上唱歌。 = Los pájaros cantan en el árbol. = Les oiseaux chantent dans l'arbre. = 木[き] の 上[うえ] で 鳥[とり] が 鳴いています[ないています]。

# 交通|El transporte|Les transports|交通[こうつう]
公交车;bus;el autobús;le bus;バス
出租车;taxi;el taxi;le taxi;タクシー
汽车;car;el coche;la voiture;車[くるま]
船;boat;el barco;le bateau;船[ふね]
摩托车;motorbike;la moto;la moto;バイク
站台;platform;el andén;le quai;ホーム
公交站;bus stop;la parada;l'arrêt:m;バス停[てい]
延误;delay;el retraso;le retard;遅[おく]れ
换乘;transfer;el transbordo;la correspondance;乗[の]り換[か]え
往返;return (trip);ida y vuelta;aller-retour;往復[おうふく]
堵车;traffic jam;el atasco;l'embouteillage:m;渋滞[じゅうたい]
开车;to drive;conducir;conduire;運転[うんてん]する
> 请在下一站下车。 = Baje en la próxima parada. = Descendez au prochain arrêt. = 次[つぎ] の バス停[バスてい] で 降りて[おりて] ください。
> 火车晚点十分钟。 = El tren lleva diez minutos de retraso. = Le train a dix minutes de retard. = 電車[でんしゃ] は 十分[じゅっぷん] 遅れています[おくれています]。
> 请给我一张往返票。 = Quiero un billete de ida y vuelta. = Je voudrais un billet aller-retour. = 往復[おうふく] の 切符[きっぷ] を 一枚[いちまい] ください。

# 住酒店|El alojamiento|À l'hôtel|宿泊[しゅくはく]
单人间;single room;la habitación individual;la chambre simple;シングルルーム
双人间;double room;la habitación doble;la chambre double;ダブルルーム
前台;reception;la recepción;la réception;フロント
电梯;lift;el ascensor;l'ascenseur:m;エレベーター
楼层;floor;el piso;l'étage:m;階[かい]
护照;passport;el pasaporte;le passeport;パスポート
签名;signature;la firma;la signature;サイン
无线网;wifi;el wifi;le wifi;ワイファイ
预订;to book;reservar;réserver;予約[よやく]する
取消;to cancel;cancelar;annuler;キャンセルする
吵闹的;noisy;ruidoso;bruyant;うるさい
干净的;clean;limpio;propre;清潔[せいけつ]
> 我用王的名字订了房间。 = Tengo una reserva a nombre de Wang. = J'ai une réservation au nom de Wang. = ワン の 名前[なまえ] で 予約しました[よやくしました]。
> 房间里有无线网吗？ = ¿Hay wifi en la habitación? = Il y a le wifi dans la chambre ? = 部屋[へや] で ワイファイ は 使えます[つかえます] か。
> 几点要退房？ = ¿A qué hora hay que dejar la habitación? = À quelle heure faut-il libérer la chambre ? = チェックアウト は 何時[なんじ] です か。

# 城市|Por la ciudad|En ville|町[まち]
博物馆;museum;el museo;le musée;博物館[はくぶつかん]
图书馆;library;la biblioteca;la bibliothèque;図書館[としょかん]
公园;park;el parque;le parc;公園[こうえん]
教堂;church;la iglesia;l'église:f;教会[きょうかい]
桥;bridge;el puente;le pont;橋[はし]
市场;market;el mercado;le marché;市場[いちば]
超市;supermarket;el supermercado;le supermarché;スーパー
面包店;bakery;la panadería;la boulangerie;パン屋[や]
书店;bookshop;la librería;la librairie;本屋[ほんや]
警察局;police station;la comisaría;le commissariat;警察署[けいさつしょ]
红绿灯;traffic light;el semáforo;le feu rouge;信号[しんごう]
街角;corner;la esquina;le coin;角[かど]
> 博物馆星期一关门。 = El museo cierra los lunes. = Le musée ferme le lundi. = 博物館[はくぶつかん] は 月曜日[げつようび] に 閉まります[しまります]。
> 在红绿灯那里右转。 = En el semáforo, gire a la derecha. = Au feu rouge, tournez à droite. = 信号[しんごう] を 右[みぎ] に 曲がって[まがって] ください。
> 面包店在教堂旁边。 = La panadería está al lado de la iglesia. = La boulangerie est à côté de l'église. = パン屋[パンや] は 教会[きょうかい] の 隣[となり] に あります。

# 钱和邮局|Dinero y correos|L'argent et la poste|お金[かね]と郵便[ゆうびん]
钱;money;el dinero;l'argent:m;お金[かね]
现金;cash;el efectivo;les espèces:f;現金[げんきん]
硬币;coin;la moneda;la pièce;小銭[こぜに]
银行账户;bank account;la cuenta bancaria;le compte bancaire;口座[こうざ]
邮局;post office;la oficina de correos;la poste;郵便局[ゆうびんきょく]
包裹;parcel;el paquete;le colis;小包[こづつみ]
邮票;stamp;el sello;le timbre;切手[きって]
折扣;discount;el descuento;la réduction;割引[わりびき]
收据;receipt;el recibo;le reçu;領収書[りょうしゅうしょ]
存钱;to save money;ahorrar;économiser;貯金[ちょきん]する
换钱;to exchange money;cambiar dinero;changer de l'argent;両替[りょうがえ]する
寄;to send;enviar;envoyer;送[おく]る
> 可以付现金吗？ = ¿Puedo pagar en efectivo? = Je peux payer en espèces ? = 現金[げんきん] で 払って[はらって] も いい です か。
> 我想把这个包裹寄到中国。 = Quiero enviar este paquete a China. = Je voudrais envoyer ce colis en Chine. = この 小包[こづつみ] を 中国[ちゅうごく] に 送りたい[おくりたい] です。
> 请给我收据。 = ¿Me da el recibo, por favor? = Je peux avoir le reçu, s'il vous plaît ? = 領収書[りょうしゅうしょ] を ください。

# 手机和网络|El móvil e internet|Le portable et internet|ネット
手机;mobile phone;el móvil;le portable;携帯電話[けいたいでんわ]
互联网;internet;internet;internet;インターネット
密码;password;la contraseña;le mot de passe;パスワード
应用程序;app;la aplicación;l'application:f;アプリ
信息;message;el mensaje;le message;メッセージ
充电器;charger;el cargador;le chargeur;充電器[じゅうでんき]
电池;battery;la batería;la batterie;バッテリー
屏幕;screen;la pantalla;l'écran:m;画面[がめん]
视频;video;el vídeo;la vidéo;動画[どうが]
下载;to download;descargar;télécharger;ダウンロードする
搜索;to search;buscar;chercher;検索[けんさく]する
网站;website;la página web;le site web;ウェブサイト
> 无线网密码是什么？ = ¿Cuál es la contraseña del wifi? = Quel est le mot de passe du wifi ? = ワイファイ の パスワード は 何[なん] です か。
> 我手机没电了。 = Mi móvil no tiene batería. = Mon portable n'a plus de batterie. = 携帯[けいたい] の 充電[じゅうでん] が 切れました[きれました]。
> 我给你发了一条信息。 = Te he enviado un mensaje. = Je t'ai envoyé un message. = あなた に メッセージ を 送りました[おくりました]。

# 节日|Las fiestas|Les fêtes|お祝[いわ]い
生日;birthday;el cumpleaños;l'anniversaire:m;誕生日[たんじょうび]
礼物;gift;el regalo;le cadeau;プレゼント
聚会;party;la fiesta;la fête;パーティー
圣诞节;Christmas;la Navidad;Noël;クリスマス
新年;New Year;el Año Nuevo;le Nouvel An;お正月[しょうがつ]
婚礼;wedding;la boda;le mariage;結婚式[けっこんしき]
蛋糕;cake;la tarta;le gâteau;ケーキ
假期;holidays;las vacaciones:f;les vacances:f;休[やす]み
邀请;to invite;invitar;inviter;招待[しょうたい]する
庆祝;to celebrate;celebrar;célébrer;祝[いわ]う
恭喜;congratulations;felicidades;félicitations;おめでとう
烟花;fireworks;los fuegos artificiales:m;le feu d'artifice;花火[はなび]
> 非常感谢你的礼物。 = Muchas gracias por el regalo. = Merci beaucoup pour le cadeau. = プレゼント を ありがとう ございます。
> 我想邀请你参加我的聚会。 = Quiero invitarte a mi fiesta. = Je voudrais t'inviter à ma fête. = パーティー に 招待したい[しょうたいしたい] です。
> 圣诞节你做什么？ = ¿Qué haces en Navidad? = Qu'est-ce que tu fais à Noël ? = クリスマス に 何[なに] を します か。

# 描述东西|Cómo es|Décrire|形容詞[けいようし]
大的;big;grande;grand;大[おお]きい
小的;small;pequeño;petit;小[ちい]さい
新的;new;nuevo;nouveau;新[あたら]しい
旧的;old;viejo;vieux;古[ふる]い
长的;long;largo;long;長[なが]い
短的;short;corto;court;短[みじか]い
快的;fast;rápido;rapide;速[はや]い
慢的;slow;lento;lent;遅[おそ]い
容易的;easy;fácil;facile;簡単[かんたん]
难的;difficult;difícil;difficile;難[むずか]しい
重的;heavy;pesado;lourd;重[おも]い
轻的;light;ligero;léger;軽[かる]い
> 这个练习很容易。 = Este ejercicio es muy fácil. = Cet exercice est très facile. = この 練習[れんしゅう] は とても 簡単[かんたん] です。
> 这个包太重了。 = Este bolso pesa demasiado. = Ce sac est trop lourd. = この かばん は 重すぎます[おもすぎます]。
> 请说慢一点。 = ¿Puede hablar más despacio, por favor? = Vous pouvez parler plus lentement, s'il vous plaît ? = もう 少し[すこし] ゆっくり 話して[はなして] ください。

# 副词|Muy, ya, también|Les adverbes|副詞[ふくし]
经常;often;a menudo;souvent;よく
几乎;almost;casi;presque;ほとんど
很;very;muy;très;とても
只;only;solo;seulement;だけ
也;also;también;aussi;も
马上;right away;enseguida;tout de suite;すぐ
已经;already;ya;déjà;もう
还;still;todavía;encore;まだ
早;early;temprano;tôt;早[はや]く
晚;late;tarde;tard;遅[おそ]く
一起;together;juntos;ensemble;一緒[いっしょ]に
也许;maybe;quizás;peut-être;たぶん
> 我已经看过这部电影了。 = Ya he visto esta película. = J'ai déjà vu ce film. = この 映画[えいが] は もう 見ました[みました]。
> 我们一起去看电影吧。 = Vamos juntos al cine. = Allons au cinéma ensemble. = 一緒に[いっしょに] 映画[えいが] を 見ましょう[みましょう]。
> 我经常在家吃晚饭。 = Ceno a menudo en casa. = Je dîne souvent à la maison. = よく 家[いえ] で 晩ご飯[ばんごはん] を 食べます[たべます]。

# 连接词|Los conectores|Les connecteurs|接続詞[せつぞくし]
和;and;y;et;と
或者;or;o;ou;または
但是;but;pero;mais;でも
因为;because;porque;parce que;なぜなら
所以;so;por eso;donc;だから
如果;if;si;si;もし
当……的时候;when;cuando;quand;時[とき]
然后;then;luego;ensuite;それから
虽然;although;aunque;même si;けれども
比如;for example;por ejemplo;par exemple;例[たと]えば
没有（某物）;without;sin;sans;なしで
为了;in order to;para;pour;ために
> 很累，但是很开心。（女性说） = Estoy cansada, pero contenta. = Je suis fatiguée mais contente. = 疲れました[つかれました] が、 楽しかった[たのしかった] です。
> 因为下雨，我待在家里。 = Me quedo en casa porque llueve. = Je reste à la maison parce qu'il pleut. = 雨[あめ] だから 家[いえ] に います。
> 如果有时间，我就去。 = Si tengo tiempo, voy. = Si j'ai le temps, j'y vais. = 時間[じかん] が あれば 行きます[いきます]。

# 家里的动作|La rutina|La routine|日課[にっか]
起床;to get up;levantarse;se lever;起[お]きる
睡觉;to sleep;dormir;dormir;寝[ね]る
洗澡;to shower;ducharse;se doucher;シャワーを浴[あ]びる
穿;to put on;ponerse;mettre;着[き]る
打扫;to clean;limpiar;nettoyer;掃除[そうじ]する
洗;to wash;lavar;laver;洗[あら]う
打开;to open;abrir;ouvrir;開[あ]ける
关上;to close;cerrar;fermer;閉[し]める
等待;to wait;esperar;attendre;待[ま]つ
帮助;to help;ayudar;aider;手伝[てつだ]う
使用;to use;usar;utiliser;使[つか]う
给;to give;dar;donner;あげる
> 我每天七点起床。 = Me levanto todos los días a las siete. = Je me lève tous les jours à sept heures. = 毎日[まいにち] 七時[しちじ] に 起きます[おきます]。
> 能帮我一下吗？ = ¿Me puedes ayudar, por favor? = Tu peux m'aider, s'il te plaît ? = ちょっと 手伝って[てつだって] もらえます か。
> 请等我五分钟。 = Espérame cinco minutos, por favor. = Attends-moi cinq minutes, s'il te plaît. = 五分[ごふん] 待って[まって] ください。

# 沟通|Comunicarse|Communiquer|伝[つた]える
说／告诉;to say, to tell;decir;dire;言[い]う
询问;to ask;preguntar;demander;聞[き]く
回答;to answer;responder;répondre;答[こた]える
打电话;to call;llamar;appeler;電話[でんわ]する
理解;to understand;entender;comprendre;分[わ]かる
知道;to know;saber;savoir;知[し]る
认为;to think;pensar;penser;思[おも]う
教;to teach;enseñar;enseigner;教[おし]える
翻译;to translate;traducir;traduire;翻訳[ほんやく]する
重复;to repeat;repetir;répéter;繰[く]り返[かえ]す
介绍;to introduce;presentar;présenter;紹介[しょうかい]する
感谢;to thank;agradecer;remercier;感謝[かんしゃ]する
> 这个词是什么意思？ = ¿Qué significa esta palabra? = Que signifie ce mot ? = この 言葉[ことば] は どういう 意味[いみ] です か。
> 我觉得你说得对。 = Creo que tienes razón. = Je pense que tu as raison. = あなた の 言う[いう] 通り[とおり] だ と 思います[おもいます]。
> 我明天早上给你打电话。 = Te llamo mañana por la mañana. = Je t'appelle demain matin. = 明日[あした] の 朝[あさ] 電話します[でんわします]。

# 来去和变化|Ir y venir|Aller et venir|移動[いどう]
来;to come;venir;venir;来[く]る
进入;to enter;entrar;entrer;入[はい]る
出去;to go out;salir;sortir;出[で]る
回来;to come back;volver;revenir;帰[かえ]る
到达;to arrive;llegar;arriver;着[つ]く
出发;to leave;irse;partir;出発[しゅっぱつ]する
停下;to stop;parar;s'arrêter;止[と]まる
开始;to begin;empezar;commencer;始[はじ]める
继续;to continue;continuar;continuer;続[つづ]ける
改变;to change;cambiar;changer;変[か]える
找到;to find;encontrar;trouver;見[み]つける
拿;to take;coger;prendre;取[と]る
> 商店几点开门？ = ¿A qué hora abre la tienda? = À quelle heure ouvre le magasin ? = 店[みせ] は 何時[なんじ] に 開きます[あきます] か。
> 他刚到家。 = Él acaba de llegar a casa. = Il vient d'arriver à la maison. = 彼[かれ] は 今[いま] 家[いえ] に 着きました[つきました]。
> 我开始学做饭了。 = He empezado a aprender a cocinar. = J'ai commencé à apprendre à cuisiner. = 料理[りょうり] を 習い始めました[ならいはじめました]。

# 文化艺术|La cultura|La culture|文化[ぶんか]
艺术;art;el arte;l'art:m;芸術[げいじゅつ]
画;painting;el cuadro;le tableau;絵[え]
展览;exhibition;la exposición;l'exposition:f;展覧会[てんらんかい]
音乐会;concert;el concierto;le concert;コンサート
戏剧;theatre;el teatro;le théâtre;演劇[えんげき]
历史;history;la historia;l'histoire:f;歴史[れきし]
文化;culture;la cultura;la culture;文化[ぶんか]
传统;tradition;la tradición;la tradition;伝統[でんとう]
诗;poem;el poema;le poème;詩[し]
故事;tale;el cuento;le conte;物語[ものがたり]
著名的;famous;famoso;célèbre;有名[ゆうめい]
门票;admission ticket;la entrada;le billet d'entrée;入場券[にゅうじょうけん]
> 这幅画很有名。 = Este cuadro es muy famoso. = Ce tableau est très célèbre. = この 絵[え] は とても 有名[ゆうめい] です。
> 我对历史很感兴趣。 = Me interesa mucho la historia. = Je m'intéresse beaucoup à l'histoire. = 歴史[れきし] に とても 興味[きょうみ] が あります。
> 你看过这个展览吗？ = ¿Has visto esta exposición? = Tu as vu cette exposition ? = この 展覧会[てんらんかい] を 見ました[みました] か。

# 新闻和社会|La sociedad|La société|社会[しゃかい]
新闻;news;la noticia;les informations:f;ニュース
报纸;newspaper;el periódico;le journal;新聞[しんぶん]
政府;government;el gobierno;le gouvernement;政府[せいふ]
法律;law;la ley;la loi;法律[ほうりつ]
社会;society;la sociedad;la société;社会[しゃかい]
经济;economy;la economía;l'économie:f;経済[けいざい]
世界;world;el mundo;le monde;世界[せかい]
和平;peace;la paz;la paix;平和[へいわ]
人们;people;la gente;les gens:m;人々[ひとびと]
事故;accident;el accidente;l'accident:m;事故[じこ]
权利;right;el derecho;le droit;権利[けんり]
问题;problem;el problema;le problème;問題[もんだい]
> 我每天早上看新闻。 = Leo las noticias todas las mañanas. = Je lis les informations tous les matins. = 毎朝[まいあさ] ニュース を 見ます[みます]。
> 这是个非常严重的问题。 = Es un problema muy grave. = C'est un problème très grave. = これ は とても 深刻な[しんこくな] 問題[もんだい] です。
> 世界正在快速变化。 = El mundo está cambiando rápidamente. = Le monde change rapidement. = 世界[せかい] は 急速に[きゅうそくに] 変わっています[かわっています]。

# 环境|El medio ambiente|L'environnement|環境[かんきょう]
环境;environment;el medio ambiente;l'environnement:m;環境[かんきょう]
污染;pollution;la contaminación;la pollution;汚染[おせん]
垃圾;rubbish;la basura;les déchets:m;ごみ
回收;to recycle;reciclar;recycler;リサイクルする
能源;energy;la energía;l'énergie:f;エネルギー
地球;Earth;la Tierra;la Terre;地球[ちきゅう]
气候;climate;el clima;le climat;気候[きこう]
塑料;plastic;el plástico;le plastique;プラスチック
空气;air;el aire;l'air:m;空気[くうき]
植物;plant;la planta;la plante;植物[しょくぶつ]
保护;to protect;proteger;protéger;守[まも]る
减少;to reduce;reducir;réduire;減[へ]らす
> 我们必须保护环境。 = Debemos proteger el medio ambiente. = Nous devons protéger l'environnement. = 環境[かんきょう] を 守らなければ[まもらなければ] なりません。
> 我们尽量少用塑料。 = Intentamos usar menos plástico. = Nous essayons d'utiliser moins de plastique. = プラスチック を 減らす[へらす] ように しています。
> 请把垃圾扔在这里。 = Tira la basura aquí, por favor. = Jette les déchets ici, s'il te plaît. = ごみ は ここ に 捨てて[すてて] ください。

# 人际关系|Las relaciones|Les relations|人間関係[にんげんかんけい]
男朋友;boyfriend;el novio;le petit ami;彼氏[かれし]
情侣;couple;la pareja;le couple;カップル
邻居;neighbour;el vecino;le voisin;隣[となり]の人[ひと]
客人;guest;el invitado;l'invité:m;ゲスト
父母;parents;los padres:m;les parents:m;両親[りょうしん]
表亲;cousin;el primo;le cousin;いとこ
叔叔;uncle;el tío;l'oncle:m;おじ
阿姨;aunt;la tía;la tante;おば
爱;love;el amor;l'amour:m;愛[あい]
结婚;to get married;casarse;se marier;結婚[けっこん]する
离婚;to divorce;divorciarse;divorcer;離婚[りこん]する
信任;to trust;confiar;faire confiance;信[しん]じる
> 他们去年结婚了。 = Se casaron el año pasado. = Ils se sont mariés l'année dernière. = 二人[ふたり] は 去年[きょねん] 結婚しました[けっこんしました]。
> 我的邻居很友善。 = Mis vecinos son muy amables. = Mes voisins sont très gentils. = 隣の人[となりのひと] は とても 親切[しんせつ] です。
> 我和男朋友住在一起。 = Vivo con mi novio. = J'habite avec mon petit ami. = 彼氏[かれし] と 一緒に[いっしょに] 住んでいます[すんでいます]。

# 求职|Buscar trabajo|Chercher un emploi|就職[しゅうしょく]
工作（名词）;job, work;el trabajo;le travail;仕事[しごと]
公司;company;la empresa;l'entreprise:f;会社[かいしゃ]
面试;interview;la entrevista;l'entretien:m;面接[めんせつ]
简历;CV;el currículum;le CV;履歴書[りれきしょ]
经验;experience;la experiencia;l'expérience:f;経験[けいけん]
合同;contract;el contrato;le contrat;契約[けいやく]
技能;skill;la habilidad;la compétence;スキル
兼职;part-time;a tiempo parcial;à temps partiel;アルバイト
全职;full-time;a tiempo completo;à temps plein;フルタイム
雇用;to hire;contratar;embaucher;雇[やと]う
辞职;to resign;dimitir;démissionner;辞[や]める
成功;success;el éxito;le succès;成功[せいこう]
> 我有三年经验。 = Tengo tres años de experiencia. = J'ai trois ans d'expérience. = 三年[さんねん] の 経験[けいけん] が あります。
> 我星期四有面试。 = Tengo una entrevista el jueves. = J'ai un entretien jeudi. = 木曜日[もくようび] に 面接[めんせつ] が あります。
> 我在找兼职工作。 = Busco un trabajo a tiempo parcial. = Je cherche un travail à temps partiel. = アルバイト を 探しています[さがしています]。

# 表达观点|Dar una opinión|Donner son avis|意見[いけん]
想法;idea;la idea;l'idée:f;アイデア
意见;opinion;la opinión;l'avis:m;意見[いけん]
理由;reason;la razón;la raison;理由[りゆう]
结果;result;el resultado;le résultat;結果[けっか]
例子;example;el ejemplo;l'exemple:m;例[れい]
区别;difference;la diferencia;la différence;違[ちが]い
未来;future;el futuro;l'avenir:m;未来[みらい]
过去;past;el pasado;le passé;過去[かこ]
梦想;dream;el sueño;le rêve;夢[ゆめ]
重要的;important;importante;important;大切[たいせつ]
同意;to agree;estar de acuerdo;être d'accord;賛成[さんせい]する
决定;to decide;decidir;décider;決[き]める
> 我同意你的意见。 = Estoy de acuerdo contigo. = Je suis d'accord avec toi. = あなた の 意見[いけん] に 賛成[さんせい] です。
> 这是个很好的主意。 = Es una idea muy buena. = C'est une très bonne idée. = それ は いい アイデア です。
> 我的梦想是环游世界。 = Mi sueño es viajar por el mundo. = Mon rêve est de voyager dans le monde entier. = 私[わたし] の 夢[ゆめ] は 世界[せかい] を 旅する[たびする] こと です。
`;
