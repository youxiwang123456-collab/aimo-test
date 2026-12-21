/* 暧昧人格测试 · 3 分钟鉴定你的暧昧段位 V3.5（由 V3.5 JSON 重建） */
(function () {
  'use strict';
  const SCORING = { primaryPoints: 2, secondaryPoints: 1 };
  const RESULTS = [{"id":"R01","no":"HB-0001","glyph":"💋","accent":"#C0392B","soft":"#FADBD8","title":"暧昧试探高手","definition":"擅长在模糊地带反复试探，但从不轻易说破。","field":"「模糊地带」试探艺术","comment":"您擅长在说与不说之间反复拉扯，让对方始终猜不透您的心思。","skill":"若即若离，不轻易说破","weakness":"对方也试探时，您也会慌","traits":["暧昧试探","拉扯高手","不说破"],"touchLevel":3,"radar":{"试探":9,"撩拨":6,"肢体":4,"占有":3,"暧昧期":8},"bestMatch":"R07","worstMatch":"R11","nightTalk":"如果我们单独喝杯酒，你大概率会先聊些什么？"},{"id":"R02","no":"HB-0002","glyph":"✨","accent":"#8E44AD","soft":"#E8DAEF","title":"撩而不自知","definition":"自己没想多，动作和话却让对方心跳加速。","field":"「天然撩拨」体质","comment":"您自己没想多，无心插柳却让对方心跳加速，撩人功力不自知。","skill":"无意撩拨，被误会","weakness":"被追问时会慌","traits":["天然撩人","被误会","无心插柳"],"touchLevel":3,"radar":{"试探":4,"撩拨":9,"肢体":3,"占有":2,"暧昧期":7},"bestMatch":"R05","worstMatch":"R12","nightTalk":"不小心说漏嘴后，你会怎么补救？"},{"id":"R03","no":"HB-0003","glyph":"🫴","accent":"#D35400","soft":"#FDEBD0","title":"肢体语言官","definition":"通过身体接触和肢体动作表达好感，比语言更直接。","field":"「肢体语言」官方","comment":"您通过身体接触和肢体动作表达好感，比语言更直接、更诚恳。","skill":"肢体先行，语言跟上","weakness":"对方退缩时会不知所措","traits":["肢体接触","直接表达","不绕弯"],"touchLevel":4,"radar":{"试探":5,"撩拨":5,"肢体":9,"占有":6,"暧昧期":4},"bestMatch":"R06","worstMatch":"R02","nightTalk":"看电影时，你会先主动靠过去吗？"},{"id":"R04","no":"HB-0004","glyph":"💬","accent":"#2980B9","soft":"#D6EAF8","title":"语言挑逗艺术家","definition":"喜欢用文字和声音营造暧昧，擅长撩拨。","field":"「文字挑逗」艺术家","comment":"您喜欢用文字和声音营造暧昧，擅长撩拨，嘴甜又会制造心动。","skill":"文字撩人，嘴甜","weakness":"面对面时反而害羞","traits":["语言挑逗","文字撩人","声音温柔"],"touchLevel":2,"radar":{"试探":6,"撩拨":9,"肢体":2,"占有":3,"暧昧期":5},"bestMatch":"R07","worstMatch":"R11","nightTalk":"深夜发消息时，你最喜欢开头怎么说？"},{"id":"R05","no":"HB-0005","glyph":"🕯️","accent":"#16A085","soft":"#D5F5E3","title":"氛围维持者","definition":"擅长制造适合进一步发展的约会场景和氛围。","field":"「约会氛围」维持者","comment":"您擅长制造适合进一步发展的约会场景和氛围，灯光、地点、话题都很到位。","skill":"氛围感拉满，场景布置","weakness":"对方不懂氛围时会失落","traits":["氛围营造","约会规划","场景感"],"touchLevel":3,"radar":{"试探":4,"撩拨":5,"肢体":6,"占有":4,"暧昧期":8},"bestMatch":"R01","worstMatch":"R12","nightTalk":"选约会地点时，你会先想到哪种氛围？"},{"id":"R06","no":"HB-0006","glyph":"⚡","accent":"#C0392B","soft":"#FADBD8","title":"边界试探者","definition":"喜欢试探对方底线，看对方会不会退缩。","field":"「边界试探」代表","comment":"您喜欢试探对方底线，看对方会不会退缩，拉扯中寻找安全感。","skill":"试探底线，掌控节奏","weakness":"对方也试探时会乱","traits":["边界试探","拉扯","掌控欲"],"touchLevel":3,"radar":{"试探":9,"撩拨":4,"肢体":5,"占有":8,"暧昧期":3},"bestMatch":"R03","worstMatch":"R11","nightTalk":"如果对方退缩一步，你会继续还是停下？"},{"id":"R07","no":"HB-0007","glyph":"😳","accent":"#E74C3C","soft":"#FADBD8","title":"脸红选手","definition":"被撩到反应明显，容易脸红、心跳、避开目光。","field":"「易红脸」选手","comment":"被撩到反应明显，容易脸红、心跳、避开目光，藏不住心思。","skill":"反应真实，心思透明","weakness":"被撩太狠时会慌乱","traits":["易脸红","心思透明","害羞"],"touchLevel":2,"radar":{"试探":3,"撩拨":7,"肢体":3,"占有":2,"暧昧期":9},"bestMatch":"R01","worstMatch":"R12","nightTalk":"被对方盯着看时，你第一反应是躲开还是回视？"},{"id":"R08","no":"HB-0008","glyph":"🌙","accent":"#7F8C8D","soft":"#ECF0F1","title":"午夜小王子","definition":"只在深夜才愿意展示暧昧的一面，深夜聊天更开放。","field":"「深夜聊天」小王子","comment":"只在深夜才愿意展示暧昧的一面，深夜聊天更开放、更真诚。","skill":"深夜倾诉，真诚敞开","weakness":"白天反而拘谨","traits":["深夜聊天","真诚开放","夜猫子"],"touchLevel":2,"radar":{"试探":5,"撩拨":6,"肢体":3,"占有":4,"暧昧期":9},"bestMatch":"R04","worstMatch":"R02","nightTalk":"凌晨两点收到消息，你会立刻回还是故意拖一下？"},{"id":"R09","no":"HB-0009","glyph":"💘","accent":"#9B59B6","soft":"#E8DAEF","title":"肉麻话术制造机","definition":"擅长说让人又害羞又心动的话。","field":"「肉麻话术」制造机","comment":"擅长说让人又害羞又心动的话，话术库深，甜言蜜语不断。","skill":"肉麻话术，甜言蜜语","weakness":"对方不买账时会尴尬","traits":["肉麻话术","甜言蜜语","心动"],"touchLevel":2,"radar":{"试探":4,"撩拨":9,"肢体":2,"占有":3,"暧昧期":6},"bestMatch":"R07","worstMatch":"R11","nightTalk":"想让对方心动时，你最爱说哪句话？"},{"id":"R10","no":"HB-0010","glyph":"🔒","accent":"#34495E","soft":"#ECF0F1","title":"占有欲隐藏版","definition":"表面不说，内心很介意对方和别人暧昧。","field":"「占有欲」隐藏版","comment":"表面不说，内心很介意对方和别人暧昧，独占欲强但不轻易表露。","skill":"内敛占有，默默关注","weakness":"对方暧昧别人时会难受","traits":["占有欲","内敛","独占"],"touchLevel":4,"radar":{"试探":5,"撩拨":3,"肢体":8,"占有":9,"暧昧期":2},"bestMatch":"R06","worstMatch":"R02","nightTalk":"发现对方和异性聊得开心，你会怎么做？"},{"id":"R11","no":"HB-0011","glyph":"⏳","accent":"#F39C12","soft":"#FDEBD0","title":"暧昧期拖延症","definition":"喜欢暧昧过程，不想确定关系。","field":"「暧昧期」拖延症","comment":"喜欢暧昧过程，不想确定关系，享受不确定的拉扯感。","skill":"享受暧昧，不急于定义","weakness":"对方想确定时会慌","traits":["暧昧期","拖延","享受过程"],"touchLevel":2,"radar":{"试探":6,"撩拨":4,"肢体":3,"占有":2,"暧昧期":9},"bestMatch":"R01","worstMatch":"R10","nightTalk":"不想确定关系时，你会用什么话题转移？"},{"id":"R12","no":"HB-0012","glyph":"🎯","accent":"#27AE60","soft":"#D5F5E3","title":"直球进攻型","definition":"不喜欢暧昧，想谈就直接谈，想亲就亲。","field":"「直球进攻」型","comment":"不喜欢暧昧，想谈就直接谈，想亲就亲，不绕弯子。","skill":"直球表白，行动力强","weakness":"对方需要试探时会吓到","traits":["直球","行动力","不绕弯"],"touchLevel":4,"radar":{"试探":2,"撩拨":5,"肢体":7,"占有":8,"暧昧期":1},"bestMatch":"R03","worstMatch":"R11","nightTalk":"想确定关系时，你会直接说出来吗？"}];
  const QUESTIONS = [{"id":"Q01","module":"第一模块：深夜聊天与文字暧昧","text":"凌晨两点，对方发来「睡了吗？有点想你」，你会？","options":[{"label":"A","text":"回「睡了，刚做了个梦，梦里有你」","primary":2,"primaryId":"R03","secondary":10,"secondaryId":"R11"},{"label":"B","text":"回「在想你呢，失眠」","primary":2,"primaryId":"R03","secondary":7,"secondaryId":"R08"},{"label":"C","text":"回「在忙工作，明天再说」","primary":7,"primaryId":"R08","secondary":3,"secondaryId":"R04"},{"label":"D","text":"回「没睡，正等你消息」","primary":6,"primaryId":"R07","secondary":0,"secondaryId":"R01"}]},{"id":"Q02","module":"第一模块：深夜聊天与文字暧昧","text":"对方说「今晚不想一个人睡」，你会怎么回？","options":[{"label":"A","text":"「那今晚陪我吧」","primary":3,"primaryId":"R04","secondary":1,"secondaryId":"R02"},{"label":"B","text":"「我也不想，巧了」","primary":10,"primaryId":"R11","secondary":11,"secondaryId":"R12"},{"label":"C","text":"「明天再谈，先睡吧」","primary":0,"primaryId":"R01","secondary":6,"secondaryId":"R07"},{"label":"D","text":"「我马上过去」","primary":10,"primaryId":"R11","secondary":1,"secondaryId":"R02"}]},{"id":"Q03","module":"第一模块：深夜聊天与文字暧昧","text":"想让对方心动时，你最爱说哪句话？","options":[{"label":"A","text":"「你今天味道挺好闻的」","primary":4,"primaryId":"R05","secondary":3,"secondaryId":"R04"},{"label":"B","text":"「能陪我走一段路吗？」","primary":6,"primaryId":"R07","secondary":4,"secondaryId":"R05"},{"label":"C","text":"「下次一起去看电影」","primary":4,"primaryId":"R05","secondary":2,"secondaryId":"R03"},{"label":"D","text":"「我喜欢你，现在就告诉你」","primary":7,"primaryId":"R08","secondary":4,"secondaryId":"R05"}]},{"id":"Q04","module":"第一模块：深夜聊天与文字暧昧","text":"对方深夜发消息说失眠，你会？","options":[{"label":"A","text":"陪对方聊到天亮","primary":0,"primaryId":"R01","secondary":4,"secondaryId":"R05"},{"label":"B","text":"语音通话陪对方入睡","primary":5,"primaryId":"R06","secondary":7,"secondaryId":"R08"},{"label":"C","text":"说「明天再聊，先睡」","primary":8,"primaryId":"R09","secondary":2,"secondaryId":"R03"},{"label":"D","text":"问「怎么了？发生什么事了？」","primary":0,"primaryId":"R01","secondary":8,"secondaryId":"R09"}]},{"id":"Q05","module":"第二模块：肢体接触与亲密距离","text":"看电影时，对方的手不经意放在你大腿上，你会？","options":[{"label":"A","text":"自然握住对方的手","primary":0,"primaryId":"R01","secondary":3,"secondaryId":"R04"},{"label":"B","text":"看看对方反应，不动","primary":2,"primaryId":"R03","secondary":5,"secondaryId":"R06"},{"label":"C","text":"直接把对方拉过来","primary":5,"primaryId":"R06","secondary":7,"secondaryId":"R08"},{"label":"D","text":"脸红，但不敢动","primary":9,"primaryId":"R10","secondary":0,"secondaryId":"R01"}]},{"id":"Q06","module":"第二模块：肢体接触与亲密距离","text":"单独在房间里，门关上后，你第一反应是？","options":[{"label":"A","text":"靠过去，想抱抱对方","primary":5,"primaryId":"R06","secondary":2,"secondaryId":"R03"},{"label":"B","text":"看看对方想做什么","primary":2,"primaryId":"R03","secondary":5,"secondaryId":"R06"},{"label":"C","text":"赶紧找别的话题聊","primary":7,"primaryId":"R08","secondary":8,"secondaryId":"R09"},{"label":"D","text":"提议一起做点什么","primary":6,"primaryId":"R07","secondary":9,"secondaryId":"R10"}]},{"id":"Q07","module":"第二模块：肢体接触与亲密距离","text":"对方主动靠过来，你会？","options":[{"label":"A","text":"迎上去，亲对方","primary":10,"primaryId":"R11","secondary":4,"secondaryId":"R05"},{"label":"B","text":"脸红，后退半步","primary":9,"primaryId":"R10","secondary":6,"secondaryId":"R07"},{"label":"C","text":"看看对方要干什么","primary":4,"primaryId":"R05","secondary":10,"secondaryId":"R11"},{"label":"D","text":"装没事，继续聊天","primary":9,"primaryId":"R10","secondary":5,"secondaryId":"R06"}]},{"id":"Q08","module":"第二模块：肢体接触与亲密距离","text":"约会时，对方突然搂住你腰，你会？","options":[{"label":"A","text":"顺势靠过去","primary":7,"primaryId":"R08","secondary":9,"secondaryId":"R10"},{"label":"B","text":"愣一下，然后不拒绝","primary":1,"primaryId":"R02","secondary":6,"secondaryId":"R07"},{"label":"C","text":"轻轻挣开，换个话题","primary":5,"primaryId":"R06","secondary":11,"secondaryId":"R12"},{"label":"D","text":"直接问「干什么？」","primary":10,"primaryId":"R11","secondary":6,"secondaryId":"R07"}]},{"id":"Q09","module":"第三模块：约会场景与氛围营造","text":"去对方家/酒店，灯光你倾向于怎么开？","options":[{"label":"A","text":"调暗，营造暧昧氛围","primary":3,"primaryId":"R04","secondary":10,"secondaryId":"R11"},{"label":"B","text":"关掉主灯，只开台灯","primary":4,"primaryId":"R05","secondary":10,"secondaryId":"R11"},{"label":"C","text":"开着主灯，正常聊天","primary":1,"primaryId":"R02","secondary":0,"secondaryId":"R01"},{"label":"D","text":"先问对方喜欢什么光","primary":8,"primaryId":"R09","secondary":0,"secondaryId":"R01"}]},{"id":"Q10","module":"第三模块：约会场景与氛围营造","text":"选约会地点时，你会先想到哪种氛围？","options":[{"label":"A","text":"包厢KTV、深夜便利店","primary":8,"primaryId":"R09","secondary":4,"secondaryId":"R05"},{"label":"B","text":"咖啡厅角落、夜晚公园","primary":3,"primaryId":"R04","secondary":9,"secondaryId":"R10"},{"label":"C","text":"商场、电影院等公共场所","primary":11,"primaryId":"R12","secondary":4,"secondaryId":"R05"},{"label":"D","text":"家里看电影、做饭","primary":4,"primaryId":"R05","secondary":0,"secondaryId":"R01"}]},{"id":"Q11","module":"第三模块：约会场景与氛围营造","text":"聚餐后想延长相处时间，你会提议去哪？","options":[{"label":"A","text":"找个安静的地方继续聊","primary":7,"primaryId":"R08","secondary":1,"secondaryId":"R02"},{"label":"B","text":"去散步，走走","primary":9,"primaryId":"R10","secondary":3,"secondaryId":"R04"},{"label":"C","text":"直接说「不了，回家吧」","primary":11,"primaryId":"R12","secondary":7,"secondaryId":"R08"},{"label":"D","text":"提议去喝一杯","primary":7,"primaryId":"R08","secondary":11,"secondaryId":"R12"}]},{"id":"Q12","module":"第三模块：约会场景与氛围营造","text":"想和对方单独相处，你会怎么安排？","options":[{"label":"A","text":"直接说「今晚陪我吧」","primary":1,"primaryId":"R02","secondary":11,"secondaryId":"R12"},{"label":"B","text":"找个理由一起出门","primary":10,"primaryId":"R11","secondary":9,"secondaryId":"R10"},{"label":"C","text":"说「有空一起做点什么」","primary":11,"primaryId":"R12","secondary":10,"secondaryId":"R11"},{"label":"D","text":"发消息问对方今晚有没有空","primary":11,"primaryId":"R12","secondary":8,"secondaryId":"R09"}]},{"id":"Q13","module":"第四模块：吃醋与占有欲","text":"发现对方和异性聊得很开心，你会？","options":[{"label":"A","text":"假装不在意，内心不舒服","primary":1,"primaryId":"R02","secondary":10,"secondaryId":"R11"},{"label":"B","text":"问问对方对方是谁","primary":6,"primaryId":"R07","secondary":1,"secondaryId":"R02"},{"label":"C","text":"觉得没关系，各有各的生活","primary":6,"primaryId":"R07","secondary":7,"secondaryId":"R08"},{"label":"D","text":"直接加入对话，打断他们","primary":6,"primaryId":"R07","secondary":1,"secondaryId":"R02"}]},{"id":"Q14","module":"第四模块：吃醋与占有欲","text":"对方被别人追求，你会？","options":[{"label":"A","text":"感到不爽，但不说出来","primary":10,"primaryId":"R11","secondary":5,"secondaryId":"R06"},{"label":"B","text":"关心对方，但不表态","primary":1,"primaryId":"R02","secondary":9,"secondaryId":"R10"},{"label":"C","text":"觉得正常，不干涉","primary":11,"primaryId":"R12","secondary":9,"secondaryId":"R10"},{"label":"D","text":"直接表白，抢在对方之前","primary":11,"primaryId":"R12","secondary":8,"secondaryId":"R09"}]},{"id":"Q15","module":"第四模块：吃醋与占有欲","text":"想让对方只关注你，你会？","options":[{"label":"A","text":"制造一些小浪漫，独占对方时间","primary":5,"primaryId":"R06","secondary":9,"secondaryId":"R10"},{"label":"B","text":"多和对方聊天，增加互动","primary":8,"primaryId":"R09","secondary":7,"secondaryId":"R08"},{"label":"C","text":"觉得没必要，各有各的社交","primary":5,"primaryId":"R06","secondary":9,"secondaryId":"R10"},{"label":"D","text":"直接问对方喜不喜欢你","primary":6,"primaryId":"R07","secondary":10,"secondaryId":"R11"}]},{"id":"Q16","module":"第四模块：吃醋与占有欲","text":"对方说「我觉得我们适合做朋友」，你会？","options":[{"label":"A","text":"说「好吧，朋友也不错」","primary":5,"primaryId":"R06","secondary":6,"secondaryId":"R07"},{"label":"B","text":"感到失望，但不表现出来","primary":2,"primaryId":"R03","secondary":5,"secondaryId":"R06"},{"label":"C","text":"说「不，我想多一些」","primary":8,"primaryId":"R09","secondary":2,"secondaryId":"R03"},{"label":"D","text":"问「为什么？」","primary":0,"primaryId":"R01","secondary":8,"secondaryId":"R09"}]},{"id":"Q17","module":"第五模块：暧昧期与关系定义","text":"对方说「我们算什么关系」，你会？","options":[{"label":"A","text":"说「暧昧期，挺好的」","primary":7,"primaryId":"R08","secondary":3,"secondaryId":"R04"},{"label":"B","text":"说「男女朋友，确定吧」","primary":2,"primaryId":"R03","secondary":3,"secondaryId":"R04"},{"label":"C","text":"说「先不用定义」","primary":7,"primaryId":"R08","secondary":6,"secondaryId":"R07"},{"label":"D","text":"反问「你觉得呢？」","primary":6,"primaryId":"R07","secondary":1,"secondaryId":"R02"}]},{"id":"Q18","module":"第五模块：暧昧期与关系定义","text":"不想确定关系时，你会用什么话题转移？","options":[{"label":"A","text":"说「先享受现在的感觉」","primary":1,"primaryId":"R02","secondary":2,"secondaryId":"R03"},{"label":"B","text":"说「我们再聊聊这个」","primary":10,"primaryId":"R11","secondary":5,"secondaryId":"R06"},{"label":"C","text":"说「看电影/吃饭去」","primary":3,"primaryId":"R04","secondary":11,"secondaryId":"R12"},{"label":"D","text":"说「工作太忙，没时间想这个」","primary":0,"primaryId":"R01","secondary":4,"secondaryId":"R05"}]},{"id":"Q19","module":"第五模块：暧昧期与关系定义","text":"对方想直接表白，你觉得？","options":[{"label":"A","text":"好，我正等这句话","primary":5,"primaryId":"R06","secondary":0,"secondaryId":"R01"},{"label":"B","text":"需要再考虑考虑","primary":10,"primaryId":"R11","secondary":2,"secondaryId":"R03"},{"label":"C","text":"觉得太快了，不想那么快","primary":11,"primaryId":"R12","secondary":8,"secondaryId":"R09"},{"label":"D","text":"直接说「我喜欢你」","primary":4,"primaryId":"R05","secondary":11,"secondaryId":"R12"}]},{"id":"Q20","module":"第五模块：暧昧期与关系定义","text":"暧昧期最让你着迷的是？","options":[{"label":"A","text":"不确定关系的拉扯感","primary":9,"primaryId":"R10","secondary":4,"secondaryId":"R05"},{"label":"B","text":"文字和眼神的暧昧","primary":8,"primaryId":"R09","secondary":0,"secondaryId":"R01"},{"label":"C","text":"靠近对方的心跳感","primary":9,"primaryId":"R10","secondary":7,"secondaryId":"R08"},{"label":"D","text":"终于确定关系的那一刻","primary":2,"primaryId":"R03","secondary":1,"secondaryId":"R02"}]},{"id":"Q21","module":"第六模块：反应与表达","text":"被对方盯着看时，你第一反应？","options":[{"label":"A","text":"脸红，移开目光","primary":0,"primaryId":"R01","secondary":5,"secondaryId":"R06"},{"label":"B","text":"回视，挑衅般笑笑","primary":8,"primaryId":"R09","secondary":5,"secondaryId":"R06"},{"label":"C","text":"问「干嘛看我？」","primary":11,"primaryId":"R12","secondary":8,"secondaryId":"R09"},{"label":"D","text":"假装没发现，继续自己的事","primary":3,"primaryId":"R04","secondary":11,"secondaryId":"R12"}]},{"id":"Q22","module":"第六模块：反应与表达","text":"喝醉后看到心仪的人，你会？","options":[{"label":"A","text":"主动靠过去，想贴贴","primary":3,"primaryId":"R04","secondary":2,"secondaryId":"R03"},{"label":"B","text":"说「我想你了」","primary":0,"primaryId":"R01","secondary":1,"secondaryId":"R02"},{"label":"C","text":"装没事，正常聊天","primary":9,"primaryId":"R10","secondary":11,"secondaryId":"R12"},{"label":"D","text":"发消息说「在哪？出来」","primary":9,"primaryId":"R10","secondary":7,"secondaryId":"R08"}]},{"id":"Q23","module":"第六模块：反应与表达","text":"对方突然贴耳说话，你会？","options":[{"label":"A","text":"身体僵住，心跳加速","primary":4,"primaryId":"R05","secondary":3,"secondaryId":"R04"},{"label":"B","text":"侧头，靠得更近","primary":8,"primaryId":"R09","secondary":0,"secondaryId":"R01"},{"label":"C","text":"笑笑，推开一点","primary":2,"primaryId":"R03","secondary":10,"secondaryId":"R11"},{"label":"D","text":"问「说什么？」","primary":4,"primaryId":"R05","secondary":6,"secondaryId":"R07"}]},{"id":"Q24","module":"第六模块：反应与表达","text":"要确定关系，你倾向于什么方式？","options":[{"label":"A","text":"直接说「做我男/女朋友吧」","primary":3,"primaryId":"R04","secondary":8,"secondaryId":"R09"},{"label":"B","text":"制造一个浪漫场景，顺势表白","primary":1,"primaryId":"R02","secondary":6,"secondaryId":"R07"},{"label":"C","text":"先说「我们试试看」","primary":3,"primaryId":"R04","secondary":2,"secondaryId":"R03"},{"label":"D","text":"等对方先说","primary":1,"primaryId":"R02","secondary":3,"secondaryId":"R04"}]}];
  /* ===== 拓展档案：暧昧人格说明书 / 心动暗号 / 相处雷区 ===== */
  const DOSSIER = {
    R01: { manual: { outside: '忽冷忽热难以捉摸，像一部没有剧透的连载。', inside: '每次欲言又止，心里都已排练过八百遍台词。', trigger: '对方先沉不住气、反过来试探你的那一秒。' }, codes: ['今晚的月亮适合说一半，留一半', '你先猜——猜对了我也不说', '我不主动找你，但你出现时我秒回'], mines: ['别逼我给关系下定义，逼急了我真的会消失几天', '别用同款话术反撩，我会当真的'] },
    R02: { manual: { outside: '行走的荷尔蒙，随手一个动作都在发电。', inside: '被指出「你在撩我」时，内心警报响成一片。', trigger: '对方一本正经地说「我刚才是认真的」。' }, codes: ['我刚才那句是随口说的……但你想听，我可以再讲一遍', '不是故意撩你，是你站得太近了', '我对谁都一样——除了心跳那一下'], mines: ['别追问「你到底什么意思」，我真是字面意思', '别替我对外宣布关系，我会当场宕机'] },
    R03: { manual: { outside: '靠得很近，动手永远比动嘴快。', inside: '每个「顺手」的接触，都是设计好的巧合。', trigger: '对方自然回握、没有躲开的那半秒。' }, codes: ['过来坐这边，外面冷', '手给我，人多别走丢', '靠近点，屏幕反光看不清'], mines: ['别突然躲开，我会僵在原地假装伸懒腰', '别只在文字里热情，我会以为你嫌弃我'] },
    R04: { manual: { outside: '嘴甜会撩，隔着屏幕都能让人心动。', inside: '见了面反而语塞，腹稿当场全部作废。', trigger: '对方深夜秒回、还稳稳接住了你的梗。' }, codes: ['刚看到一句话，第一反应是你', '打个语音吧，打字表达不出我的语气', '我说的每句都算数，你自己挑一句信'], mines: ['别已读不回，我会把一条消息改到天亮', '别说我油，我这是限量供应'] },
    R05: { manual: { outside: '约会有剧本，灯光座位全是心机。', inside: '计划表改了五版，只为看起来像临时起意。', trigger: '对方忽然说「今天这样刚刚好」。' }, codes: ['这家店我路过很多次，一直想带个人来', '今晚我不赶时间，你呢', '灯刚好，位置刚好，你刚好'], mines: ['别全程看手机，我会觉得布置全白费', '别拆穿我的「顺便」，承认有心机会要我的命'] },
    R06: { manual: { outside: '胆子大，什么边界都敢试。', inside: '每次越界前，都在观察你会不会退。', trigger: '你不退反进，和他对视三秒不躲。' }, codes: ['试试看，我又不会吃了你', '你再靠近一点，我就当你同意了', '这道边界，你想让我过吗'], mines: ['别比我更冷静，我会立刻收手', '别把试探当冒犯，我分得清分寸——大概'] },
    R07: { manual: { outside: '一撩就红，反应真实得可爱。', inside: '表面慌乱，小剧场已经连播三集。', trigger: '对方突然凑近，盯着你不说话。' }, codes: ['我不是脸红，是今天有点热', '你别盯着我看，心跳声你都听得见了', '刚才那个瞬间，我在心里重播了十遍'], mines: ['别当众调侃我脸红，我会想当场蒸发', '别突然凑太近，我需要缓冲带'] },
    R08: { manual: { outside: '白天高冷，深夜判若两人。', inside: '凌晨的坦诚，是白天不敢交出的真心。', trigger: '对方在深夜也愿意接住你的真心话。' }, codes: ['睡了吗？没睡的话聊两句', '这句话白天我说不出口，你懂', '今晚月亮很好，适合说实话'], mines: ['别把深夜的话拿到白天当众复读', '别催我白天也这么热情，电量不支持'] },
    R09: { manual: { outside: '情话连发，甜到齁人。', inside: '每句肉麻台词，都在备忘录里打磨过三遍。', trigger: '对方被撩到脱口而出「你这人怎么这样」。' }, codes: ['我这不是油，是为你定制的甜', '别人问我为什么笑——想到了好东西，就是你', '这句情话的保质期是一辈子'], mines: ['别面无表情听完还问「然后呢」，我会当场卡壳', '别套路反撩，我会词穷到脚趾抠地'] },
    R10: { manual: { outside: '云淡风轻，看起来什么都不在乎。', inside: '谁碰你一下，心里的账本记得清清楚楚。', trigger: '对方主动跟别人保持距离，只对你特殊。' }, codes: ['没事，你随意（说这话时眼神并不随意）', '你刚才笑挺开心，谁逗的，说说', '别人问起你，我说关我什么事——你懂的'], mines: ['别试探我的底线，我吃醋不说但记账', '别当着我的面讲别人撩你，一次都不行'] },
    R11: { manual: { outside: '享受暧昧，永远差最后一步。', inside: '不是不想确定，是怕说破后连现在都没了。', trigger: '对方说「我们这样也挺好的」。' }, codes: ['急什么，好戏都在后头', '我们不定义，我们只发展', '这层窗户纸捅破就没得玩了'], mines: ['别催我表态，催急了我会原地装死', '别说「别人都确定了」，我会假装没听见'] },
    R12: { manual: { outside: '不讲武德，上来就是王炸。', inside: '直球不是莽，是懒得绕弯，目标明确。', trigger: '对方也直球回击，不扭捏不装傻。' }, codes: ['我喜欢你，理由想听吗？很长', '别想了，答案就是我', '浪费的时间拿去暧昧？我不干'], mines: ['别让我猜来猜去，猜两次我就烦了', '别欲拒还迎，我认真起来很吓人'] }
  };
  /* ===== 最暴露三道题：按题目×选项的吐槽文案（A-D） ===== */
  const EXPOSE = {
    Q01: ['梦里有你——凌晨两点开始编剧本，敬业。', '直接承认想你，诚实得可疑。', '「明天再说」：装的，你手机其实攥在手里。', '「正等你消息」——守株待兔型选手。'],
    Q02: ['「那今晚陪我吧」——接得比抢答还快。', '「巧了」——这默契谁信是巧合。', '「先睡吧」——嘴上劝睡，心里记仇。', '「马上过去」——比外卖小哥还快。'],
    Q03: ['夸味道好闻——距离近到能闻见，实锤。', '把心动安排得像散步，水平很高。', '「下次看电影」——挂账型心动，下次遥遥无期。', '心动不过夜型选手，表白权抢得快。'],
    Q04: ['陪聊到天亮——你自己明天不上班吗。', '语音陪睡——声音是糖做的吧。', '冷面热心，回完就去蹲消息。', '查岗式关心，句句都在点上。'],
    Q05: ['自然握住——手速证明一切。', '表面淡定，心跳开演唱会。', '直接拉过来——主动权焊死在手里。', '脸红不敢动——定力在装样子。'],
    Q06: ['靠过去想抱——直接按了快进键。', '先观察再定剧本，伪装成摄像头。', '找话题聊——话题是掩护，眼神出卖你。', '正经人装模作样大赛第一名。'],
    Q07: ['迎上去亲——这题你抢答了。', '退是退了，嘴角没压住。', '成年人的谨慎，全是戏。', '装的——聊的啥你事后根本不记得。'],
    Q08: ['顺势靠过去——腰比嘴诚实。', '「愣一下」是给别人看的。', '手挣开了，耳朵还红着。', '明知故问，就想听TA解释。'],
    Q09: ['调暗灯光——气氛组骨干认证。', '只开台灯——光影大师，讲究。', '开主灯——光明正大（才怪）。', '问对方喜欢什么光——体贴里藏着试探。'],
    Q10: ['KTV便利店——深夜限定风味。', '咖啡角落夜公园——文艺暧昧路线。', '商场电影院——安全区常驻居民。', '家里——直接跳到主场作战。'],
    Q11: ['舍不得散场型选手。', '把「不想回家」说成锻炼。', '口是心非观察样本。', '微醺是您的主场道具。'],
    Q12: ['「今晚陪我」——简单粗暴但有效。', '理由越蹩脚，心意越明显。', '把主动权包装成随缘。', '礼貌铺垫型心动，先问有没有空。'],
    Q13: ['假装不在意——意不意你自己知道。', '案件调查科在编人员。', '嘴上说说的吧，手指都在攥紧。', '直接加入打断——领土意识过于直白。'],
    Q14: ['不爽不说——内伤型选手。', '按兵不动的猎人。', '您的心真的大吗？未必。', '抢先表白——速度快过抢红包。'],
    Q15: ['制造浪漫独占时间，手段丰富。', '多聊增加互动，润物细无声。', '真的吗？我不信。', '把「喜欢吗」当任务领取。'],
    Q16: ['「朋友也不错」——心在滴血嘴在笑。', '情绪管理满分，委屈自己扛。', '难得的坦白局，加鸡腿。', '复盘型人格当场上线。'],
    Q17: ['你显然很享受暧昧期。', '落袋为安型选手。', '窗户纸保护协会会长。', '把球踢回去的老手。'],
    Q18: ['标准答案级别的逃避。', '话题拖延大师。', '一招鲜吃遍天。', '万能挡箭牌收藏家。'],
    Q19: ['心里早打好了腹稿。', '「再考虑」——考虑什么你早想好了。', '嘴上嫌快，身体没跑。', '连表白权都要抢。'],
    Q20: ['拉扯感——工龄深厚的从业者。', '文字眼神流派资深受众。', '靠近的心跳——生理反应型选手。', '确定关系那一刻——直球预备役。'],
    Q21: ['脸红移开——定力垫底冠军。', '对视battle你从不输。', '嘴硬心软代言人。', '假装没发现，余光全程锁定。'],
    Q22: ['主动贴贴——酒是勇气外挂。', '酒后吐真言，句句真心。', '清醒的伪装者。', '醉了也要发号施令。'],
    Q23: ['身体僵住——系统当场卡顿。', '靠得更近——胆子比想象中大。', '推开的手，迟迟没用力。', '耳朵明明听见了。'],
    Q24: ['直接说——简洁有力，喜欢签收。', '仪式感刚需用户。', '「试试看」——给自己留退路的谨慎派。', '等对方先说——等不到就一直暧昧下去。']
  };
  RESULTS.forEach(function (r) { if (DOSSIER[r.id]) Object.assign(r, DOSSIER[r.id]); });

  const RESULTS_BY_ID = {};
  RESULTS.forEach(function (r) { RESULTS_BY_ID[r.id] = r; });

  function scoresFor(answers) {
    const scores = new Array(RESULTS.length).fill(0);
    const primaryHits = new Array(RESULTS.length).fill(0);
    const secondaryHits = new Array(RESULTS.length).fill(0);
    (answers || []).forEach(function (choice, qi) {
      if (choice === null || choice === undefined) return;
      const q = QUESTIONS[qi];
      if (!q) return;
      const opt = q.options[choice];
      if (!opt) return;
      scores[opt.primary] += SCORING.primaryPoints;
      scores[opt.secondary] += SCORING.secondaryPoints;
      primaryHits[opt.primary] += 1;
      secondaryHits[opt.secondary] += 1;
    });
    return { scores: scores, primaryHits: primaryHits, secondaryHits: secondaryHits };
  }

  function computeResult(answers) {
    const s = scoresFor(answers);
    let maxScore = s.scores[0];
    for (let i = 1; i < RESULTS.length; i++) {
      if (s.scores[i] > maxScore) maxScore = s.scores[i];
    }
    const tied = [];
    for (let i = 0; i < RESULTS.length; i++) {
      if (s.scores[i] === maxScore) tied.push(i);
    }
    if (tied.length === 1) return RESULTS[tied[0]];
    let maxPrimary = s.primaryHits[tied[0]];
    for (let i = 1; i < tied.length; i++) {
      if (s.primaryHits[tied[i]] > maxPrimary) maxPrimary = s.primaryHits[tied[i]];
    }
    const tied2 = tied.filter(function (i) { return s.primaryHits[i] === maxPrimary; });
    if (tied2.length === 1) return RESULTS[tied2[0]];
    let maxSecondary = s.secondaryHits[tied2[0]];
    for (let i = 1; i < tied2.length; i++) {
      if (s.secondaryHits[tied2[i]] > maxSecondary) maxSecondary = s.secondaryHits[tied2[i]];
    }
    const tied3 = tied2.filter(function (i) { return s.secondaryHits[i] === maxSecondary; });
    return RESULTS[tied3[Math.floor(Math.random() * tied3.length)]];
  }

  function tierOf(title) {
    const m = /^(特级|国家一级|国家级|国家认证|一级)/.exec(title);
    return m ? m[1] : '特别认证';
  }

  function stars(n) {
    var s = '';
    for (var i = 0; i < n; i++) s += '★';
    for (var i = 0; i < 5 - n; i++) s += '☆';
    return s;
  }

  const $ = function (id) { return document.getElementById(id); };
  const el = {
    screens: { home: $('screen-home'), quiz: $('screen-quiz'), loading: $('screen-loading'), result: $('screen-result') },
    startBtn: $('startBtn'),
    progressCount: $('progressCount'), progressTrack: $('progressTrack'), progressFill: $('progressFill'),
    questionNumber: $('questionNumber'), questionText: $('questionText'), options: $('options'), backBtn: $('backBtn'),
    loadingLine: $('loadingLine'), resultHeadline: $('resultHeadline'), certificate: $('certificate'),
    copyResultBtn: $('copyResultBtn'), saveImageBtn: $('saveImageBtn'),
    shareModal: $('shareModal'), shareImg: $('shareImg'), shareDownload: $('shareDownload'),
    shareClose: $('shareClose'), shareBack: $('shareBack'), shareMeta: $('shareMeta'),
    restartBtn: $('restartBtn'), printBtn: $('printBtn'), duet: $('duetBlock'), peerBanner: $('peerBanner')
  };
  const state = { answers: new Array(QUESTIONS.length).fill(null), index: 0, locked: false, lastResult: null, peerId: null };
  let advanceTimer = null, loadingTimer = null, loadingDelayTimer = null;
  function pad2(n) { return String(n).padStart(2, '0'); }

  function showScreen(name) {
    Object.keys(el.screens).forEach(function (key) { el.screens[key].hidden = key !== name; });
    document.body.dataset.screen = name;
    if (name === 'home') document.title = '暧昧人格测试 · 3 分钟鉴定你的暧昧段位';
    else if (name === 'quiz') document.title = '第 ' + (state.index + 1) + ' 题 · 暧昧人格测试';
    else if (name === 'loading') document.title = '正在鉴定 · 暧昧人格测试';
    else if (name === 'result') document.title = '你的暧昧性格 · 暧昧人格测试';
    window.scrollTo(0, 0);
  }

  function startQuiz() {
    clearTimers();
    state.answers = new Array(QUESTIONS.length).fill(null);
    state.index = 0; state.locked = false; state.lastResult = null;
    showScreen('quiz'); renderQuestion();
    if (el.duet) el.duet.hidden = true;
  }

  function clearTimers() {
    clearTimeout(advanceTimer); clearInterval(loadingTimer); clearTimeout(loadingDelayTimer);
    advanceTimer = null; loadingTimer = null; loadingDelayTimer = null;
  }

  function renderQuestion() {
    const q = QUESTIONS[state.index];
    if (!q) return;
    const total = QUESTIONS.length;
    el.questionNumber.textContent = '问题 ' + pad2(state.index + 1);
    el.questionText.textContent = q.text;
    el.progressCount.textContent = pad2(state.index + 1) + ' / ' + pad2(total);
    el.progressFill.style.width = (((state.index + 1) / total) * 100).toFixed(2) + '%';
    el.progressTrack.setAttribute('aria-valuenow', String(state.index + 1));
    el.backBtn.disabled = state.index === 0;
    el.options.innerHTML = '';
    const chosen = state.answers[state.index];
    q.options.forEach(function (opt, i) {
      const btn = document.createElement('button');
      btn.type = 'button'; btn.className = 'option'; btn.dataset.index = String(i);
      btn.setAttribute('aria-pressed', chosen === i ? 'true' : 'false');
      if (chosen === i) btn.classList.add('chosen');
      const letter = document.createElement('span');
      letter.className = 'opt-letter'; letter.setAttribute('aria-hidden', 'true'); letter.textContent = opt.label;
      const text = document.createElement('span');
      text.className = 'opt-text'; text.textContent = opt.text;
      btn.appendChild(letter); btn.appendChild(text);
      btn.addEventListener('click', function () { choose(i); });
      el.options.appendChild(btn);
    });
    state.locked = false;
  }

  function choose(optionIndex) {
    if (state.locked) return;
    state.locked = true;
    state.answers[state.index] = optionIndex;
    el.options.querySelectorAll('.option').forEach(function (btn, i) {
      const on = i === optionIndex;
      btn.classList.toggle('chosen', on);
      btn.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    advanceTimer = setTimeout(function () {
      advanceTimer = null; state.locked = false;
      if (state.index < QUESTIONS.length - 1) { state.index += 1; renderQuestion(); }
      else { finishQuiz(); }
    }, 430);
  }

  function finishQuiz() {
    if (state.answers.some(function (a) { return a === null; })) {
      state.index = state.answers.indexOf(null); renderQuestion(); return;
    }
    const winner = computeResult(state.answers);
    state.lastResult = winner;
    showScreen('loading');
    const lines = ['正在翻阅你的暧昧档案…', '正在核对十二种暧昧性格…', '正在为你的结果盖章…'];
    let li = 0; el.loadingLine.textContent = lines[0];
    loadingTimer = setInterval(function () { li = (li + 1) % lines.length; el.loadingLine.textContent = lines[li]; }, 360);
    loadingDelayTimer = setTimeout(function () {
      clearInterval(loadingTimer); loadingTimer = null;
      renderCertificate(winner); renderDuet(winner); showScreen('result');
    }, 1150);
  }

  function hexA(hex, alpha) {
    var h = String(hex || '#B4462A').replace('#', '');
    if (h.length === 3) h = h.split('').map(function (c) { return c + c; }).join('');
    var n = parseInt(h, 16);
    if (isNaN(n)) return 'rgba(180, 70, 42, ' + alpha + ')';
    return 'rgba(' + ((n >> 16) & 255) + ', ' + ((n >> 8) & 255) + ', ' + (n & 255) + ', ' + alpha + ')';
  }

  function radarSvg(radar, accent) {
    var keys = Object.keys(radar || {});
    var n = keys.length || 5;
    var cx = 170, cy = 150, R = 86;
    function pt(i, ratio) {
      var a = -Math.PI / 2 + i * 2 * Math.PI / n;
      return [cx + Math.cos(a) * R * ratio, cy + Math.sin(a) * R * ratio];
    }
    var out = [];
    out.push('<svg viewBox="0 0 340 300" role="img" aria-label="暧昧指数雷达图" xmlns="http://www.w3.org/2000/svg">');
    [0.25, 0.5, 0.75, 1].forEach(function (f) {
      var pts = [];
      for (var i = 0; i < n; i++) {
        var p = pt(i, f);
        pts.push(p[0].toFixed(1) + ',' + p[1].toFixed(1));
      }
      out.push('<polygon points="' + pts.join(' ') + '" fill="' + (f === 1 ? 'rgba(255, 255, 255, 0.62)' : 'none') +
        '" stroke="rgba(124, 58, 237, ' + (f === 1 ? '0.34' : '0.14') + ')" stroke-width="1"/>');
    });
    for (var i = 0; i < n; i++) {
      var p = pt(i, 1);
      out.push('<line x1="' + cx + '" y1="' + cy + '" x2="' + p[0].toFixed(1) + '" y2="' + p[1].toFixed(1) +
        '" stroke="rgba(124, 58, 237, 0.14)" stroke-width="1"/>');
    }
    var vp = [];
    keys.forEach(function (k, i) {
      var p = pt(i, Math.max(0.1, Math.min(1, (radar[k] || 0) / 10)));
      vp.push(p[0].toFixed(1) + ',' + p[1].toFixed(1));
    });
    out.push('<polygon points="' + vp.join(' ') + '" fill="' + hexA(accent, 0.18) + '" stroke="' + accent +
      '" stroke-width="2.4" stroke-linejoin="round"/>');
    keys.forEach(function (k, i) {
      var p = pt(i, Math.max(0.1, Math.min(1, (radar[k] || 0) / 10)));
      out.push('<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="3" fill="#FFFFFF" stroke="' +
        accent + '" stroke-width="2"/>');
    });
    keys.forEach(function (k, i) {
      var a = -Math.PI / 2 + i * 2 * Math.PI / n;
      var lx = cx + Math.cos(a) * (R + 27);
      var ly = cy + Math.sin(a) * (R + 27);
      var anchor = Math.abs(Math.cos(a)) < 0.35 ? 'middle' : (Math.cos(a) > 0 ? 'start' : 'end');
      var isTop = Math.sin(a) < -0.4;
      var nameY = isTop ? ly - 12 : ly;
      var valY = isTop ? ly + 2 : ly + 15;
      out.push('<text x="' + lx.toFixed(1) + '" y="' + nameY.toFixed(1) + '" text-anchor="' + anchor +
        '" font-size="12" letter-spacing="1" fill="#6B5B7E" font-family="PingFang SC, Microsoft YaHei, sans-serif">' +
        k + '</text>');
      out.push('<text x="' + lx.toFixed(1) + '" y="' + valY.toFixed(1) + '" text-anchor="' + anchor +
        '" font-size="12" font-weight="bold" fill="' + accent + '" font-family="Georgia, serif">' +
        (radar[k] || 0) + '</text>');
    });
    out.push('</svg>');
    return out.join('');
  }

  /* 统一印章：所有结果共用同一枚“暧昧人格测试委员会”认证章（canvas 绘制，长图截图更稳） */
  function sealText(c, text, y, fs, sp, fill, weight, family) {
    c.save();
    c.font = weight + ' ' + fs + 'px ' + family;
    c.fillStyle = fill;
    c.textAlign = 'center';
    c.textBaseline = 'alphabetic';
    var chars = text.split('');
    var widths = chars.map(function (ch) { return c.measureText(ch).width; });
    var total = widths.reduce(function (a, b) { return a + b; }, 0) + sp * (chars.length - 1);
    var x = 80 - total / 2;
    chars.forEach(function (ch, i) {
      c.fillText(ch, x + widths[i] / 2, y);
      x += widths[i] + sp;
    });
    c.restore();
  }

  function sealArc(c, text, r, fs, sp, fill, weight, family, bottom) {
    c.save();
    c.font = weight + ' ' + fs + 'px ' + family;
    c.fillStyle = fill;
    c.textAlign = 'center';
    c.textBaseline = 'alphabetic';
    var chars = text.split('');
    var widths = chars.map(function (ch) { return c.measureText(ch).width; });
    var total = widths.reduce(function (a, b) { return a + b; }, 0) + sp * (chars.length - 1);
    var dir = bottom ? -1 : 1;
    var cursor = (bottom ? Math.PI / 2 : -Math.PI / 2) - dir * (total / 2) / r;
    chars.forEach(function (ch, i) {
      var adv = (widths[i] + sp) / r;
      var mid = cursor + dir * adv / 2;
      c.save();
      c.translate(80 + Math.cos(mid) * r, 80 + Math.sin(mid) * r);
      c.rotate(bottom ? mid - Math.PI / 2 : mid + Math.PI / 2);
      c.fillText(ch, 0, 0);
      c.restore();
      cursor += dir * adv;
    });
    c.restore();
  }

  function sealStamp() {
    var D = 3, S = 160;
    var cv = document.createElement('canvas');
    cv.width = cv.height = S * D;
    cv.className = 'dp-stamp';
    cv.setAttribute('role', 'img');
    cv.setAttribute('aria-label', '暧昧人格测试委员会 认证印章');
    var c = cv.getContext('2d');
    c.scale(D, D);
    var serif = '"Songti SC", STSong, SimSun, serif';
    var ink = c.createLinearGradient(20, 16, 140, 144);
    ink.addColorStop(0, '#6A1FA8');
    ink.addColorStop(0.5, '#5A189A');
    ink.addColorStop(1, '#7B2CBF');

    c.strokeStyle = ink;
    c.lineWidth = 1.8;
    c.beginPath(); c.arc(80, 80, 76, 0, Math.PI * 2); c.stroke();

    c.save();
    c.globalAlpha = 0.3; c.lineWidth = 0.5;
    c.beginPath(); c.arc(80.6, 79.4, 76, 0, Math.PI * 2); c.stroke();
    c.restore();

    c.save();
    c.globalAlpha = 0.6; c.lineWidth = 0.6;
    c.beginPath(); c.arc(80, 80, 71, 0, Math.PI * 2); c.stroke();
    c.restore();

    c.save();
    c.globalAlpha = 0.45; c.lineWidth = 1.6; c.lineCap = 'round';
    c.setLineDash([0.5, 4.2]);
    c.beginPath(); c.arc(80, 80, 67.5, 0, Math.PI * 2); c.stroke();
    c.restore();

    c.save();
    c.strokeStyle = '#7B2CBF'; c.globalAlpha = 0.5; c.lineWidth = 0.5;
    c.setLineDash([1.4, 3]);
    c.beginPath(); c.arc(80, 80, 46, 0, Math.PI * 2); c.stroke();
    c.restore();

    sealArc(c, '暧昧人格测试委员会', 52.5, 12, 2.6, ink, '700', serif, false);
    sealArc(c, 'AMBIGUOUS · BEHAVIOR · AWARDS', 62, 6.2, 1.9, '#5A189A', '700', 'Georgia, "Times New Roman", serif', true);

    c.save();
    c.fillStyle = '#7B2CBF';
    c.font = '9px "Segoe UI Symbol", "Apple Symbols", serif';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText('✦', 15, 80);
    c.fillText('✦', 145, 80);
    c.restore();

    var med = c.createRadialGradient(66, 66, 3, 80, 80, 46);
    med.addColorStop(0, '#FFFFFF');
    med.addColorStop(0.58, '#FAEFFE');
    med.addColorStop(1, '#EFDCFB');
    c.beginPath(); c.arc(80, 80, 42, 0, Math.PI * 2);
    c.fillStyle = med; c.fill();
    c.strokeStyle = ink; c.lineWidth = 1.3; c.stroke();

    c.save();
    c.strokeStyle = '#7B2CBF'; c.globalAlpha = 0.55; c.lineWidth = 0.5;
    c.setLineDash([1.4, 3]);
    c.beginPath(); c.arc(80, 80, 37.5, 0, Math.PI * 2); c.stroke();
    c.restore();

    sealText(c, '暧昧', 74, 23, 2.5, '#5A189A', '700', serif);
    sealText(c, '鉴定', 103, 23, 2.5, '#5A189A', '700', serif);
    return cv;
  }

  function renderCertificate(result) {
    el.certificate.className = 'diploma';
    el.certificate.style.setProperty('--accent', result.accent);
    el.certificate.style.setProperty('--soft', result.soft);
    el.certificate.setAttribute('aria-label', '暧昧测试结果：' + result.title);
    var traitHtml = result.traits.map(function (t) { return '<li>' + t + '</li>'; }).join('');
    var bestName = '', worstName = '';
    RESULTS.forEach(function (r) { if (r.id === result.bestMatch) bestName = r.title; if (r.id === result.worstMatch) worstName = r.title; });
    var manualHtml = '';
    if (result.manual) {
      manualHtml = [['外人眼中', result.manual.outside], ['私下真相', result.manual.inside], ['心动开关', result.manual.trigger]].map(function (row) {
        return '<div class="dp-manual-row"><span class="dp-manual-tag">' + row[0] + '</span><p>' + row[1] + '</p></div>';
      }).join('');
    }
    var exposeHtml = exposePick(state.answers, result).map(function (p) {
      var q = QUESTIONS[p.qi];
      var list = EXPOSE[q.id];
      var roast = (list && list[p.oi]) || '（以上行为已记入档案，委员会都看见了）';
      return '<div class="dp-expose-item">' +
        '<p class="dp-expose-q">第 ' + pad2(p.qi + 1) + ' 题 · ' + q.text + '</p>' +
        '<p class="dp-expose-a">你选了 ' + p.opt.label + '——「' + p.opt.text + '」</p>' +
        '<p class="dp-expose-roast">' + roast + '</p></div>';
    }).join('');
    var codesHtml = (result.codes || []).map(function (c) { return '<li>' + c + '</li>'; }).join('');
    var minesHtml = (result.mines || []).map(function (m) { return '<li>' + m + '</li>'; }).join('');
    el.certificate.innerHTML = [
      '<div class="dp-head">',
      '  <p class="dp-org">暧昧人格测试委员会</p>',
      '  <p class="dp-org-en">AMBIGUOUS BEHAVIOR AWARDS · 暧昧性格鉴定</p>',
      '  <div class="dp-orn" aria-hidden="true"><span></span><b>✦</b><span></span></div>',
      '</div>',
      '<div class="dp-hero">',
      '  <span class="dp-stamp-slot"></span>',
      '  <p class="dp-kicker">暧昧性格 · 特别认证</p>',
      '  <h3 class="dp-title">' + result.title + '</h3>',
      '  <p class="dp-field">' + result.field + ' · ' + tierOf(result.title) + '</p>',
      '  <p class="dp-quote">' + result.comment + '</p>',
      '</div>',
      '<section class="dp-block">',
      '  <div class="dp-block-head"><span class="dp-num">01</span><h4>暧昧指数<em>RADAR</em></h4><span class="dp-line"></span></div>',
      '  <div class="dp-radar">' + radarSvg(result.radar, result.accent) + '</div>',
      '</section>',
      '<section class="dp-block">',
      '  <div class="dp-block-head"><span class="dp-num">02</span><h4>鉴定摘要<em>SUMMARY</em></h4><span class="dp-line"></span></div>',
      '  <div class="dp-grid">',
      '    <div class="dp-cell"><span class="dp-label">突出技能</span><p>' + result.skill + '</p></div>',
      '    <div class="dp-cell"><span class="dp-label">已知弱点</span><p>' + result.weakness + '</p></div>',
      '    <div class="dp-cell"><span class="dp-label">肢体舒适度</span><p class="dp-stars">' + stars(result.touchLevel) + '</p></div>',
      '    <div class="dp-cell"><span class="dp-label">同频 / 相克</span><p>同频 · ' + (bestName || '—') + '<br>相克 · ' + (worstName || '—') + '</p></div>',
      '  </div>',
      '  <ul class="dp-traits" aria-label="荣誉关键词">' + traitHtml + '</ul>',
      '</section>',
      '<section class="dp-block">',
      '  <div class="dp-block-head"><span class="dp-num">03</span><h4>人格说明书<em>MANUAL</em></h4><span class="dp-line"></span></div>',
      '  <div class="dp-manual">' + manualHtml + '</div>',
      '</section>',
      '<section class="dp-block">',
      '  <div class="dp-block-head"><span class="dp-num">04</span><h4>最暴露你的三道题<em>EXPOSED</em></h4><span class="dp-line"></span></div>',
      exposeHtml,
      '</section>',
      '<section class="dp-block">',
      '  <div class="dp-block-head"><span class="dp-num">05</span><h4>暗号与雷区<em>CODES</em></h4><span class="dp-line"></span></div>',
      '  <div class="dp-codes">',
      '    <div class="dp-codes-col"><h5>心动暗号</h5><ul>' + codesHtml + '</ul></div>',
      '    <div class="dp-codes-col mines"><h5>相处雷区</h5><ul>' + minesHtml + '</ul></div>',
      '  </div>',
      '</section>',
      '<div class="dp-night"><span>专属夜话 · NIGHT TALK</span><p>' + result.nightTalk + '</p></div>',
      '<footer class="dp-foot">',
      '  <div class="dp-sign"><strong>暧昧人格测试委员会</strong>（印象中）特别颁发<br>审定日期 · 荒唐认证</div>',
      '  <div class="dp-seal" aria-label="官方认证，仅供娱乐"><span>官方认证</span><span>仅供娱乐</span></div>',
      '  <div class="dp-no">CERTIFICATE NO.<strong>' + result.no + '</strong></div>',
      '</footer>',
      '<p class="dp-disclaimer">本结果为虚构娱乐性格标签，不构成任何官方认证或心理测评</p>'
    ].join('\n');
    var stampSlot = el.certificate.querySelector('.dp-stamp-slot');
    if (stampSlot && stampSlot.parentNode) stampSlot.parentNode.replaceChild(sealStamp(), stampSlot);
  }

  function exposePick(answers, winner) {
    var picks = [];
    for (var qi = 0; qi < QUESTIONS.length; qi++) {
      var a = answers[qi];
      if (a === null || a === undefined) continue;
      var opt = QUESTIONS[qi].options[a];
      if (!opt) continue;
      var score = opt.primaryId === winner.id ? 2 : (opt.secondaryId === winner.id ? 1 : 0);
      picks.push({ qi: qi, oi: a, opt: opt, score: score, r: Math.random() });
    }
    picks.sort(function (x, y) { return (y.score - x.score) || (x.r - y.r); });
    return picks.slice(0, 3);
  }

  function duetVerdict(peerR, mineR) {
    if (peerR.id === mineR.id) return { title: '同频双开 💫', text: '你们是同一种暧昧人格——高手过招，全程心照不宣，谁先说破谁输。' };
    if (peerR.id === mineR.bestMatch) return { title: '官方盖章天选CP 💕', text: '按委员会档案，「' + peerR.title + '」正是「' + mineR.title + '」的最佳配对——这局暧昧，建议直接开演。' };
    if (peerR.id === mineR.worstMatch) return { title: '官方劝退组合 🚫', text: '委员会含泪提示：「' + peerR.title + '」与「' + mineR.title + '」相性堪忧——暧昧可以，入戏需谨慎。' };
    if (mineR.id === peerR.bestMatch) return { title: 'TA的天选CP是你 ✨', text: 'TA可能还没意识到，但委员会已经盖章：你就是「' + peerR.title + '」的官方最佳配对。' };
    if (mineR.id === peerR.worstMatch) return { title: '你把TA克得死死的 😈', text: '官方鉴定：这段关系里，先心动先破防的多半是TA。' };
    return { title: '非官方最优解 🔍', text: '按档案，跟「' + peerR.title + '」最搭的其实是「' + RESULTS_BY_ID[peerR.bestMatch].title + '」——但暧昧这种事，档案说了不算。' };
  }

  function renderDuet(mine) {
    if (!el.duet) return;
    var peerR = state.peerId ? RESULTS_BY_ID[state.peerId] : null;
    if (!peerR) { el.duet.hidden = true; return; }
    var v = duetVerdict(peerR, mine);
    el.duet.innerHTML = [
      '<h3 class="duet-title">双人对照报告</h3>',
      '<div class="duet-cards">',
      '  <div class="duet-card" style="--dc:' + peerR.accent + ';--ds:' + peerR.soft + '"><span class="duet-glyph">' + peerR.glyph + '</span><p class="duet-role">TA 的结果</p><p class="duet-name">' + peerR.title + '</p><p class="duet-field">' + peerR.field + '</p></div>',
      '  <div class="duet-vs" aria-hidden="true">VS</div>',
      '  <div class="duet-card" style="--dc:' + mine.accent + ';--ds:' + mine.soft + '"><span class="duet-glyph">' + mine.glyph + '</span><p class="duet-role">你的结果</p><p class="duet-name">' + mine.title + '</p><p class="duet-field">' + mine.field + '</p></div>',
      '</div>',
      '<p class="duet-verdict">' + v.title + '</p>',
      '<p class="duet-text">' + v.text + '</p>'
    ].join('\n');
    el.duet.hidden = false;
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) { return navigator.clipboard.writeText(text); }
    return Promise.resolve().then(function () {
      var ta = document.createElement('textarea'); ta.value = text; ta.setAttribute('readonly', '');
      ta.style.position = 'fixed'; ta.style.opacity = '0'; ta.style.left = '-9999px';
      document.body.appendChild(ta); ta.select();
      var ok = false; try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
      document.body.removeChild(ta); return ok;
    });
  }

  function showToast(message) {
    var toast = document.createElement('div'); toast.className = 'toast'; toast.textContent = message;
    document.body.appendChild(toast);
    setTimeout(function () { toast.classList.add('show'); }, 10);
    setTimeout(function () { toast.classList.remove('show'); setTimeout(function () { if (toast.parentNode) toast.parentNode.removeChild(toast); }, 300); }, 2600);
  }

  function copyResult() {
    var r = state.lastResult; if (!r) return;
    var text = [
      '【暧昧人格测试 · 暧昧段位鉴定】',
      '我的暧昧称号：' + r.title,
      '所属领域：' + r.field,
      r.comment,
      '突出技能：' + r.skill,
      '已知弱点：' + r.weakness,
      r.traits.map(function (t) { return '#' + t; }).join(' '),
      '肢体接触舒适度：' + stars(r.touchLevel) + ' (' + r.touchLevel + '/5)',
      '暧昧指数：' + Object.entries(r.radar).map(function (e) { return e[0] + ':' + e[1]; }).join('、'),
      '心动暗号：' + (r.codes || []).join(' / '),
      '相处雷区：' + (r.mines || []).join(' / '),
      '最适合 CP：' + RESULTS_BY_ID[r.bestMatch].title,
      '最不搭 CP：' + RESULTS_BY_ID[r.worstMatch].title,
      '专属夜话：' + r.nightTalk,
      '—— 暧昧人格测试委员会（虚构机构）· 仅供娱乐 ——'
    ].join('\n');
    copyText(text).then(function () { showToast('结果文案已复制，可以发给TA了'); }).catch(function () { showToast('复制失败，请长按或截图保存'); });
  }

  function initPeerBanner() {
    var rid = new URLSearchParams(location.search).get('r');
    if (rid && RESULTS_BY_ID[rid]) {
      state.peerId = rid;
      var r = RESULTS_BY_ID[rid];
      el.peerBanner.hidden = false;
      el.peerBanner.innerHTML = '💌 <strong>' + r.glyph + ' ' + r.title + '</strong> 已经测过了——你测完直接看你们的对照报告';
    }
  }

  function saveShareImage() {
    var r = state.lastResult; if (!r) return;
    var target = el.screens.result;
    if (!window.html2canvas) { showToast('长图组件未加载，请刷新页面后重试'); return; }
    if (state.saving) return;
    state.saving = true;
    var btn = el.saveImageBtn;
    var label = btn ? btn.textContent : '';
    if (btn) { btn.disabled = true; btn.textContent = '正在生成长图…'; }
    function done() {
      state.saving = false;
      if (btn) { btn.disabled = false; btn.textContent = label; }
    }
    var width = target.offsetWidth || 390;
    var scale = Math.min(3, Math.max(2, 1080 / width));
    window.html2canvas(target, {
      scale: scale,
      backgroundColor: '#F7EFFD',
      useCORS: true,
      logging: false,
      onclone: function (doc) {
        doc.documentElement.classList.add('is-capturing');
        var screen = doc.getElementById('screen-result');
        if (screen) { screen.hidden = false; screen.style.display = 'block'; }
      }
    }).then(function (canvas) {
      canvas.toBlob(function (blob) {
        done();
        if (!blob) { showToast('长图生成失败，请重试'); return; }
        var url = URL.createObjectURL(blob);
        showSharePreview(url, '暧昧鉴定书-' + r.title + '.png', canvas.width, canvas.height);
      }, 'image/png');
    }).catch(function (err) {
      done();
      if (window.console) console.error(err);
      showToast('长图生成失败，请重试');
    });
  }

  function showSharePreview(url, filename, w, h) {
    var modal = el.shareModal;
    if (!modal || !el.shareImg) {
      var a = document.createElement('a');
      a.href = url; a.download = filename;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
      return;
    }
    if (state.shareUrl) URL.revokeObjectURL(state.shareUrl);
    state.shareUrl = url;
    el.shareImg.src = url;
    if (el.shareDownload) { el.shareDownload.href = url; el.shareDownload.download = filename; }
    if (el.shareMeta) el.shareMeta.textContent = w + ' × ' + h + ' px · 已包含完整结果页';
    modal.hidden = false;
    document.body.classList.add('modal-open');
    if (el.shareClose) el.shareClose.focus();
  }

  function closeSharePreview() {
    if (!el.shareModal || el.shareModal.hidden) return;
    el.shareModal.hidden = true;
    document.body.classList.remove('modal-open');
    var url = state.shareUrl;
    state.shareUrl = null;
    if (url) setTimeout(function () { URL.revokeObjectURL(url); }, 400);
  }

  function init() {
    el.startBtn.addEventListener('click', startQuiz);
    el.backBtn.addEventListener('click', function () { if (state.locked || state.index === 0) return; state.index -= 1; renderQuestion(); });
    el.restartBtn.addEventListener('click', startQuiz);
    el.copyResultBtn.addEventListener('click', copyResult);
    if (el.saveImageBtn) el.saveImageBtn.addEventListener('click', saveShareImage);
    if (el.shareClose) el.shareClose.addEventListener('click', closeSharePreview);
    if (el.shareBack) el.shareBack.addEventListener('click', closeSharePreview);
    if (el.shareModal) el.shareModal.addEventListener('click', function (e) { if (e.target === el.shareModal) closeSharePreview(); });
    initPeerBanner();
    el.printBtn.addEventListener('click', function () { window.print(); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { closeSharePreview(); return; }
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (el.screens.quiz.hidden || state.locked) return;
      var i = ['A', 'B', 'C', 'D'].indexOf(String(e.key).toUpperCase());
      if (i >= 0 && i < QUESTIONS[state.index].options.length) { e.preventDefault(); choose(i); }
    });
    if (new URLSearchParams(location.search).get('demo') === '1') {
      state.answers = state.answers.map(function () { return Math.floor(Math.random() * 4); });
      var fixedId = new URLSearchParams(location.search).get('rid');
      var w = (fixedId && RESULTS_BY_ID[fixedId]) ? RESULTS_BY_ID[fixedId] : computeResult(state.answers);
      state.lastResult = w;
      renderCertificate(w); renderDuet(w); showScreen('result');
      return;
    }
    showScreen('home');
  }

  if (document.readyState === 'loading') { document.addEventListener('DOMContentLoaded', init); } else { init(); }
})();
