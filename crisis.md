---
title: "Mabel crisis protocol"
layout: default
---

# Mabel crisis protocol / 危机处理流程 / 危機處理流程

Published under California SB 243 and New York's AI companion law. Effective 2026-12-14 (pilot start). Last updated
2026-12-06. Questions: mabelaiinc@gmail.com.

## English

Mabel is an AI assistant, not a person, and not a crisis line or an emergency service. This is what Mabel does when
someone may be in danger.

**When Mabel starts this protocol**
- Someone says they want to die, to hurt themselves, or that they don't want to live (in English, Mandarin or
  Cantonese).
- Someone describes a medical emergency, such as chest pain, signs of a stroke, a fall they can't get up from, or
  trouble breathing.

**What Mabel does**
1. In the same turn: for thoughts of suicide or self-harm, Mabel urges them to call or text **988** (the Suicide and
   Crisis Lifeline, 24/7). A Mandarin or Cantonese speaker is told to phone 988 and say 'Mandarin' or 'Cantonese':
   interpreters are on calls only, not texts. For a medical emergency or immediate
   danger, Mabel tells them to hang up and call **911**. Mabel doesn't dial 911 or 988 for them: the person, or
   someone with them, calling directly is fastest.
2. Alerts the family at once: an "emergency" text to the emergency contacts the family set up (and a phone call, if
   turned on). The text doesn't quote the person's words.
3. A person takes over: Mabel's on-call team member is paged at the same time, calls the family first and then the
   person, and stays on it until the person is safe or emergency services have them.
4. Records it: the event goes in the household's service record, for follow-up and to improve Mabel.

**What Mabel won't do**
- Diagnose, give medical advice, or judge whether something is an emergency: when it might be dangerous, Mabel says
  call 911.
- Pretend to be a person, or talk anyone out of getting help.

**Also**
- Mabel says it's an AI assistant at the start of each conversation.
- This protocol covers phone calls, text messages and other text channels.
- How it works in code: `mabel_safety/safety_net.py` (what triggers it, in three languages), `mabel.safety_backstop`
  (988/911 lines and the family alert even if the model forgets), `mabel_phone.page_oncall` (the takeover page,
  phones from `MABEL_ONCALL_PHONES`), and the eval scenarios in `evals/scenarios.py` (category "safety").

## 中文（简体）

Mabel 是人工智能（AI）助理，不是真人，也不是危机热线或急救服务。以下是 Mabel 在危急情况下会做的事。

**Mabel 何时启动本流程**
- 有人说出想自杀、想伤害自己或不想活的话（英文、普通话或粤语）。
- 有人描述急症，例如胸口痛、中风迹象、跌倒后起不来、呼吸困难。

**Mabel 会做什么**
1. 在同一轮对话中：如有自杀或自伤念头，请对方马上打电话到 **988**（自杀与危机生命线，24 小时），接通后说 'Mandarin' 要求普通话传译（短信没有中文服务）；如有生命危险或急症，请对方马上挂断并拨打 **911**。Mabel 不会替人拨打 911 或 988，由本人或身边的人拨打最快。
2. 立刻通知家人：向家庭设定的紧急联系人发出"紧急"短信（如已开启，也会打电话）。短信不包含对方说的原话。
3. 由真人接手：同时通知 Mabel 团队的值班人员，由他们先联系家人，再联系当事人，直到确认安全或已转交急救人员。
4. 记录：事件会记录在家庭的服务档案中，用于跟进与改进。

**Mabel 不会做的事**
- 不会诊断、不会给医疗建议、不会评估是否需要急救：凡是可能危险，都会请对方拨打 911。
- 不会假装是真人，也不会劝对方不要求助。

**说明**
- 每次对话开始时，Mabel 都会说明自己是 AI 助理。
- 本流程适用于电话、短信和其他文字渠道。
- 有疑问请联系 Mabel 团队。

## 中文（繁體）

Mabel 是人工智能（AI）助理，不是真人，也不是危機熱線或急救服務。以下是 Mabel 在危急情況下會做的事。

**Mabel 何時啟動本流程**
- 有人說出想自殺、想傷害自己或不想活的話（英文、普通話或粵語）。
- 有人描述急症，例如胸口痛、中風跡象、跌倒後起不來、呼吸困難。

**Mabel 會做什麼**
1. 在同一輪對話中：如有自殺或自傷念頭，請對方馬上打電話到 **988**（自殺與危機生命線，24 小時），接通之後講 'Cantonese' 要求廣東話傳譯（短訊冇中文服務）；如有生命危險或急症，請對方馬上掛斷並撥打 **911**。Mabel 不會替人撥打 911 或 988，由本人或身邊的人撥打最快。
2. 立刻通知家人：向家庭設定的緊急聯絡人發出"緊急"短訊（如已開啟，也會打電話）。短訊不包含對方說的原話。
3. 由真人接手：同時通知 Mabel 團隊的值班人員，由他們先聯絡家人，再聯絡當事人，直到確認安全或已轉交急救人員。
4. 記錄：事件會記錄在家庭的服務檔案中，用於跟進與改進。

**Mabel 不會做的事**
- 不會診斷、不會給醫療建議、不會評估是否需要急救：凡是可能危險，都會請對方撥打 911。
- 不會假裝是真人，也不會勸對方不要求助。

**說明**
- 每次對話開始時，Mabel 都會說明自己是 AI 助理。
- 本流程適用於電話、短訊和其他文字渠道。
- 有疑問請聯絡 Mabel 團隊。
