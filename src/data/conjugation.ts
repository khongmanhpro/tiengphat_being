import type { Level } from './curriculum'

export type ConjugationGroup = 'auxiliary' | '-er' | '-ir' | '-re' | 'irregular'
export type ConjugationTable = {
  verb: string
  group: ConjugationGroup
  tense: string
  level: Level
  forms: [pronoun: string, form: string][]
  note?: string
}

/**
 * Conjugation tables, keyed by the lesson id that introduces the tense/mood.
 * Populated per lesson as that lesson's grammar point is reached (see CONTENT.md) —
 * empty for a lesson id simply means no structured table has been authored for it yet.
 */
export const conjugations: Record<string, ConjugationTable[]> = {
  // "corps" (A1) — avoir présent, dùng cho avoir mal à + nơi đau và avoir l'air + tính từ.
  corps: [
    {
      verb: 'avoir', group: 'auxiliary', tense: 'Présent', level: 'A1',
      forms: [['je', 'ai'], ['tu', 'as'], ['il / elle / on', 'a'], ['nous', 'avons'], ['vous', 'avez'], ['ils / elles', 'ont']],
      note: 'Avoir mal à + nơi đau (j’ai mal à la tête) và avoir l’air + tính từ (tu as l’air fatiguée) đều chia avoir theo chủ ngữ.',
    },
  ],
  // "metier" (A1) — être présent (je suis + nghề nghiệp) và một động từ -er đều (travailler),
  // cả hai xuất hiện trực tiếp trong hội thoại (je travaille / vous travaillez).
  metier: [
    {
      verb: 'être', group: 'auxiliary', tense: 'Présent', level: 'A1',
      forms: [['je', 'suis'], ['tu', 'es'], ['il / elle / on', 'est'], ['nous', 'sommes'], ['vous', 'êtes'], ['ils / elles', 'sont']],
      note: 'Je suis + nghề nghiệp để giới thiệu nghề của mình, không cần mạo từ un/une trước nghề.',
    },
    {
      verb: 'travailler', group: '-er', tense: 'Présent', level: 'A1',
      forms: [['je', 'travaille'], ['tu', 'travailles'], ['il / elle / on', 'travaille'], ['nous', 'travaillons'], ['vous', 'travaillez'], ['ils / elles', 'travaillent']],
      note: 'Động từ -er đều: bỏ đuôi -er khỏi nguyên mẫu, thêm -e/-es/-e/-ons/-ez/-ent vào gốc (travaill-).',
    },
  ],
  // "nombres" (A1) — prendre présent (je prends un kilo…), bất quy tắc nhưng rất thường dùng.
  nombres: [
    {
      verb: 'prendre', group: 'irregular', tense: 'Présent', level: 'A1',
      forms: [['je', 'prends'], ['tu', 'prends'], ['il / elle / on', 'prend'], ['nous', 'prenons'], ['vous', 'prenez'], ['ils / elles', 'prennent']],
      note: 'Prendre bất quy tắc: ba dạng số ít đọc giống nhau (prends/prends/prend), nhưng số nhiều đổi gốc thành pren-/prenn-.',
    },
  ],
  // "bus" (A1) — partir présent (le bus part dans dix minutes), bất quy tắc kiểu "boot verb".
  bus: [
    {
      verb: 'partir', group: 'irregular', tense: 'Présent', level: 'A1',
      forms: [['je', 'pars'], ['tu', 'pars'], ['il / elle / on', 'part'], ['nous', 'partons'], ['vous', 'partez'], ['ils / elles', 'partent']],
      note: 'Partir mất phụ âm cuối -t- ở số ít (je pars, il part) nhưng giữ lại trong gốc part- ở số nhiều (nous partons).',
    },
  ],
  // "remise" (A2) — pouvoir au conditionnel présent, dùng để xin xỏ lịch sự (vous pourriez...).
  remise: [
    {
      verb: 'pouvoir', group: 'irregular', tense: 'Conditionnel présent', level: 'A2',
      forms: [['je', 'pourrais'], ['tu', 'pourrais'], ['il / elle / on', 'pourrait'], ['nous', 'pourrions'], ['vous', 'pourriez'], ['ils / elles', 'pourraient']],
      note: 'Conditionnel dùng để xin xỏ lịch sự: vous pourriez + nguyên mẫu. Gốc pourr- (bất quy tắc) + đuôi imparfait -ais/-ais/-ait/-ions/-iez/-aient.',
    },
  ],
  // "transport_corresp" (B1) — devoir au passé composé (j'ai dû), nói đã buộc phải làm gì.
  transport_corresp: [
    {
      verb: 'devoir', group: 'irregular', tense: 'Passé composé', level: 'B1',
      forms: [['j’', 'ai dû'], ['tu', 'as dû'], ['il / elle / on', 'a dû'], ['nous', 'avons dû'], ['vous', 'avez dû'], ['ils / elles', 'ont dû']],
      note: 'Devoir ở passé composé (j’ai dû) nói đã buộc phải làm gì trong quá khứ. Participe passé dû mang dấu mũ ở giống đực số ít, nhưng due/dus/dues (giống cái/số nhiều) không có dấu.',
    },
  ],
  // "retour_experience" (B2) — pouvoir au conditionnel passé (on aurait pu), diễn đạt điều
  // đáng lẽ đã có thể xảy ra nhưng không xảy ra.
  retour_experience: [
    {
      verb: 'pouvoir', group: 'irregular', tense: 'Conditionnel passé', level: 'B2',
      forms: [['j’', 'aurais pu'], ['tu', 'aurais pu'], ['il / elle / on', 'aurait pu'], ['nous', 'aurions pu'], ['vous', 'auriez pu'], ['ils / elles', 'auraient pu']],
      note: 'Conditionnel passé = conditionnel présent của avoir/être + participe passé: diễn đạt điều đáng lẽ đã có thể xảy ra nhưng không xảy ra, ví dụ on aurait pu mieux anticiper.',
    },
  ],
  // "analyse_litteraire" (C1) — avoir au présent du subjonctif, trợ động từ cho subjonctif
  // passé (que l'auteur ait choisi…), diễn đạt một hành động đã hoàn tất mà người nói đánh giá.
  analyse_litteraire: [
    {
      verb: 'avoir', group: 'auxiliary', tense: 'Présent du subjonctif (trợ động từ cho subjonctif passé)', level: 'C1',
      forms: [['que j’', 'aie'], ['que tu', 'aies'], ['qu’il / elle / on', 'ait'], ['que nous', 'ayons'], ['que vous', 'ayez'], ['qu’ils / elles', 'aient']],
      note: 'Subjonctif passé = avoir/être ở subjonctif présent + participe passé, diễn đạt một hành động đã hoàn tất mà người nói đánh giá hoặc nghi ngờ: que l’auteur ait choisi de suspendre le récit.',
    },
  ],
  // "passe" (A2) contrasts imparfait (background) with passé composé (event),
  // using avoir/être, a regular -er verb with each auxiliary, and the irregular faire.
  passe: [
    {
      verb: 'avoir', group: 'auxiliary', tense: 'Présent (trợ động từ)', level: 'A2',
      forms: [['je', 'ai'], ['tu', 'as'], ['il / elle / on', 'a'], ['nous', 'avons'], ['vous', 'avez'], ['ils / elles', 'ont']],
      note: 'Trợ động từ cho hầu hết động từ ở passé composé, ví dụ: la pluie a commencé.',
    },
    {
      verb: 'être', group: 'auxiliary', tense: 'Présent (trợ động từ)', level: 'A2',
      forms: [['je', 'suis'], ['tu', 'es'], ['il / elle / on', 'est'], ['nous', 'sommes'], ['vous', 'êtes'], ['ils / elles', 'sont']],
      note: 'Trợ động từ cho các động từ chỉ di chuyển/trạng thái (rentrer, aller, venir…) và động từ phản thân. Participe passé hòa hợp với chủ ngữ: on est rentrés.',
    },
    {
      verb: 'commencer', group: '-er', tense: 'Passé composé', level: 'A2',
      forms: [['j’', 'ai commencé'], ['tu', 'as commencé'], ['il / elle / on', 'a commencé'], ['nous', 'avons commencé'], ['vous', 'avez commencé'], ['ils / elles', 'ont commencé']],
      note: 'Động từ -er đều: trợ động từ avoir + participe passé -é.',
    },
    {
      verb: 'rentrer', group: '-er', tense: 'Passé composé', level: 'A2',
      forms: [['je', 'suis rentré(e)'], ['tu', 'es rentré(e)'], ['il / elle / on', 'est rentré(e)(s)'], ['nous', 'sommes rentré(e)s'], ['vous', 'êtes rentré(e)(s)'], ['ils / elles', 'sont rentré(e)s']],
      note: 'Động từ đi với être: participe passé hòa hợp giống/số với chủ ngữ.',
    },
    {
      verb: 'faire', group: 'irregular', tense: 'Imparfait', level: 'A2',
      forms: [['je', 'faisais'], ['tu', 'faisais'], ['il / elle / on', 'faisait'], ['nous', 'faisions'], ['vous', 'faisiez'], ['ils / elles', 'faisaient']],
      note: 'Gốc fais- (từ nous faisons) + đuôi imparfait -ais/-ais/-ait/-ions/-iez/-aient.',
    },
    {
      verb: 'se promener', group: '-er', tense: 'Imparfait', level: 'A2',
      forms: [['je', 'me promenais'], ['tu', 'te promenais'], ['il / elle / on', 'se promenait'], ['nous', 'nous promenions'], ['vous', 'vous promeniez'], ['ils / elles', 'se promenaient']],
      note: 'Đuôi imparfait đều cho mọi động từ (trừ être): -ais/-ais/-ait/-ions/-iez/-aient, gắn vào gốc hiện tại nous (promen-).',
    },
  ],
  // "projets" (B1) contrasts futur proche (déjà décidé) với futur simple/antérieur
  // (dự định hoặc việc sẽ hoàn tất trước một mốc tương lai khác).
  projets: [
    {
      verb: 'avoir', group: 'auxiliary', tense: 'Futur simple (trợ động từ)', level: 'B1',
      forms: [['je', 'aurai'], ['tu', 'auras'], ['il / elle / on', 'aura'], ['nous', 'aurons'], ['vous', 'aurez'], ['ils / elles', 'auront']],
      note: 'Trợ động từ cho hầu hết động từ ở futur antérieur, ví dụ: j’aurai réservé.',
    },
    {
      verb: 'confirmer', group: '-er', tense: 'Futur simple', level: 'B1',
      forms: [['je', 'confirmerai'], ['tu', 'confirmeras'], ['il / elle / on', 'confirmera'], ['nous', 'confirmerons'], ['vous', 'confirmerez'], ['ils / elles', 'confirmeront']],
      note: 'Động từ -er đều: giữ nguyên động từ nguyên mẫu làm gốc, thêm đuôi futur simple -ai/-as/-a/-ons/-ez/-ont.',
    },
    {
      verb: 'réserver', group: '-er', tense: 'Futur antérieur', level: 'B1',
      forms: [['j’', 'aurai réservé'], ['tu', 'auras réservé'], ['il / elle / on', 'aura réservé'], ['nous', 'aurons réservé'], ['vous', 'aurez réservé'], ['ils / elles', 'auront réservé']],
      note: 'Futur antérieur = futur simple của avoir/être + participe passé, chỉ việc sẽ hoàn tất trước một việc tương lai khác: quand j’aurai réservé la salle, je confirmerai la date.',
    },
  ],
  // "subjonctif" (B2) contrasts indicatif (khẳng định) với subjonctif (điều cần thiết/nghi
  // ngờ), dùng être (bất quy tắc) và vérifier (-er đều) — cả hai đều xuất hiện trong hội thoại.
  subjonctif: [
    {
      verb: 'être', group: 'irregular', tense: 'Présent du subjonctif', level: 'B2',
      forms: [['que je', 'sois'], ['que tu', 'sois'], ['qu’il / elle / on', 'soit'], ['que nous', 'soyons'], ['que vous', 'soyez'], ['qu’ils / elles', 'soient']],
      note: 'Mọi mệnh đề subjonctif luôn có que/qu’ đứng trước. Gốc sois-/soy- là bất quy tắc, không liên quan tới hiện tại thường (suis, es, est…).',
    },
    {
      verb: 'vérifier', group: '-er', tense: 'Présent du subjonctif', level: 'B2',
      forms: [['que je', 'vérifie'], ['que tu', 'vérifies'], ['qu’il / elle / on', 'vérifie'], ['que nous', 'vérifiions'], ['que vous', 'vérifiiez'], ['qu’ils / elles', 'vérifient']],
      note: 'Động từ đều: gốc lấy từ ils/elles ở hiện tại (vérifi-) + đuôi -e/-es/-e/-ions/-iez/-ent. Với các động từ -ier, que nous vérifiions viết giống hệt imparfait nous vérifiions — chỉ phân biệt được nhờ que đứng trước.',
    },
  ],
}
