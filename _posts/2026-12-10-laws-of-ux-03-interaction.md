---
title: Laws of UX（三）：交互效率、系统与决策
date: 2026-12-10 10:00:00 +0800
categories: [转载, 设计原则]
tags: [设计原则, 交互设计, 心理学, Laws of UX]
description: 完整翻译 Laws of UX 中九条关于交互效率、系统复杂度与决策的设计法则。
---

本篇处理的是界面与人之间最实在的那一层摩擦：手指要移动多远、系统要在多久内回应、用户在等待中如何感知时间。另一部分法则则关乎经验与心智——用户总是带着旧产品的记忆走进新界面。还有一些法则提醒我们，复杂性不会消失，它只会在系统与人之间转移；而投入与产出从来不是均匀分布的。这一篇的九条法则，从毫秒级的响应速度与可点击区域的尺寸，一路延伸到系统层面无法被消除的复杂性，也延伸到用户在一张陌生界面里寻找熟悉感的整个过程。

> **转载说明**：本系列整理自 Jon Yablonski 的 Laws of UX（[lawsofux.com](https://lawsofux.com/)），逐条译为中文，版权归原作者所有，每条法则附原文地址，建议对照阅读。
{: .prompt-info}

## 系列目录

1. [感知、注意力与记忆偏差](/posts/laws-of-ux-01-perception/)
2. [认知负荷与行为动机](/posts/laws-of-ux-02-cognition/)
3. **交互效率、系统与决策**（本篇）

---

## 一、菲茨定律（Fitts’s Law）

> 原文：[Fitts’s Law](https://lawsofux.com/fittss-law/)
{: .prompt-info}

**一句话**：获取一个目标所需的时间，是到该目标的距离与目标尺寸的函数。

### 要点

- 触摸目标应当足够大，让用户能够准确地选中它们。
- 触摸目标之间应当留有充足的间距。
- 触摸目标应当放置在界面中便于被轻松触达的区域。

### 起源

1954 年，心理学家 Paul Fitts 在研究人类运动系统时证明：移动到某个目标所需的时间取决于与该目标之间的距离，同时与目标的尺寸成反比。按照他的法则，快速的动作与较小的目标会导致更高的错误率，这源于速度与准确性之间的权衡（speed-accuracy trade-off）。虽然菲茨定律存在多种变体，但它们都包含这一思想。菲茨定律在用户体验（UX）与用户界面（UI）设计中被广泛运用。举例来说，这条法则影响了「把交互按钮做大」这一惯例（在手指操作的移动设备上尤其如此）——更小的按钮更难、也更耗时点击。同样，用户的任务/注意力区域与任务相关按钮之间的距离，应当尽可能短。

### 延伸阅读

- 菲茨定律及其在用户体验中的应用（Fitts's Law and Its Applications in UX）—— Nielsen Norman Group
- 触屏时代的菲茨定律（Fitts’ Law In The Touch Era）—— Smashing Magazine
- 菲茨定律：界面设计中尺寸与距离的重要性（Fitts’s Law: The Importance of Size and Distance in UI Design）—— Interaction Design Foundation
- 维基百科条目：菲茨定律（Fitts’s Law on Wikipedia）—— Wikipedia
- 为手指、触摸与人而设计（第一部分）（Design for Fingers, Touch, and People, Part 1）—— Steven Hoober｜UX Matters
- 人类运动系统在控制运动幅度时的信息容量（The information capacity of the human motor system in controlling the amplitude of movement）—— Semantic Scholar

## 二、多赫蒂阈值（Doherty Threshold）

> 原文：[Doherty Threshold](https://lawsofux.com/doherty-threshold/)
{: .prompt-info}

**一句话**：当计算机与其使用者以彼此都不必等待对方的节奏（小于 400 毫秒）交互时，生产力会大幅提升。

### 要点

- 在 400 毫秒内提供系统反馈，以保持用户的注意力并提升生产力。
- 利用「感知性能」来改善响应时间，并减少用户对等待的感知。
- 动画是一种方式，可以在后台加载或处理进行时让用户在视觉上保持投入。
- 进度条有助于让等待时间变得可以忍受，无论它准确与否。
- 有意为一个流程增加延迟，实际上可以提升它的感知价值并注入信任感，即使这个流程本身所需的时间要少得多。

### 起源

1982 年，Walter J. Doherty 与 Ahrvind J. Thadani 在《IBM Systems Journal》上发表了一篇研究论文，把计算机响应时间的要求设定为 400 毫秒，而不是此前的 2000 毫秒（2 秒）标准。当人的指令被执行并在 400 毫秒内返回答案时，就被认为超越了多赫蒂阈值，而使用这类应用也被认为会让用户「上瘾」。

### 延伸阅读

- 快速响应时间的经济价值（The Economic Value of Rapid Response Time）—— Jim Elliott
- 这颗七十年代的 UX 遗珠今天依然适用（This 70s UX gem still applies today）—— Michael Gugel｜Medium
- 快速响应时间的经济价值（The Economic Value of Rapid Response Time）—— Dave Rupert
- 完成百分比进度指示器对计算机—人机界面的重要性（The importance of percent-done progress indicators for computer-human interfaces）—— Brad A. Myers

## 三、雅各布定律（Jakob’s Law）

> 原文：[Jakob’s Law](https://lawsofux.com/jakobs-law/)
{: .prompt-info}

**一句话**：用户把大部分时间花在别的网站上，这意味着用户希望你网站的工作方式，与他们已经熟悉的其他所有网站一致。

### 要点

- 用户会把围绕某个熟悉产品建立起来的预期，转移到另一个看起来相似的产品上。
- 通过借力已有的心智模型，我们可以创造出更优的用户体验：用户可以专注于自己的任务，而不是学习新的模型。
- 在做改动时，让用户在一段有限时间内继续使用熟悉的版本，以此来减少失调。

### 案例

表单控件：表单开关、单选输入乃至按钮，都源自它们对应的实体触觉形态的设计。

YouTube 改版：2017 年，YouTube 在多年几乎不变的设计之后发布了新版本，他们允许桌面用户在不做承诺的情况下逐步适应新的 Material Design 界面。用户可以预览新设计、获得一定的熟悉度、提交反馈，如果更喜欢旧版甚至还能回退。结果，仅仅通过赋予用户「在准备好时自行切换」的权力，原本不可避免的心智模型失调就被避免了。

### 起源

雅各布定律由 Jakob Nielsen 提出，他是一位用户倡导者，也是 Nielsen Norman Group 的负责人，该公司由他与 Donald A. Norman 博士（前 Apple Computer 研究副总裁）共同创立。Nielsen 博士发起了「简化可用性工程」（discount usability engineering）运动，主张以快速、低成本的方式改进用户界面，并发明了若干可用性方法，包括启发式评估。

### 延伸阅读

- 互联网用户体验的雅各布定律（Jakob’s Law of Internet User Experience）—— Nielsen Norman Group
- 学习幂律：用户界面中的一致性与创新（The Power Law of Learning: Consistency vs. Innovation in User Interfaces）—— Nielsen Norman Group
- 熟悉与新颖（Familiar vs Novel）—— Jon Yablonski｜Laws of UX
- 网页设计的十大错误（Top 10 Mistakes in Web Design）—— Nielsen Norman Group
- 网页设计的终结（End of Web Design）—— Nielsen Norman Group

## 四、心智模型（Mental Model）

> 原文：[Mental Model](https://lawsofux.com/mental-model/)
{: .prompt-info}

**一句话**：一种压缩的模型，建立在我们自认为对某个系统及其运作方式所了解的一切之上。

心智模型是一个心理学概念，与雅各布定律密切相关。

### 要点

- 我们会在头脑中围绕自认为对一个系统所了解的内容——尤其是它如何运作——形成一个工作模型，然后把这个模型套用到系统相似的新情境中。
- 让设计匹配用户的心智模型，以改善他们的体验。这使用户能够轻松地把知识从一个产品或体验迁移到另一个，而不必先花时间去理解新系统如何运作。
- 当一个产品或服务的设计与用户的心智模型保持一致时，优秀的用户体验才成为可能。以电子商务网站为例，它们使用一致的范式与惯例——如商品卡片、虚拟购物车与结账流程——以符合用户的预期。
- 缩小我们自己的心智模型与用户的心智模型之间的差距，是我们面临的最大挑战之一；为实现这一目标，我们使用多种用户研究方法（例如用户访谈、人物角色、旅程地图、共情地图）。

### 起源

心智模型的概念最初由心理学家 Kenneth Craik 在 1943 年的著作《The Nature of Explanation》中提出。他认为，人们在头脑中携带着一个关于世界如何运作的小尺度模型。这些模型被用来预测事件、进行推理并形成解释。

### 延伸阅读

- 心智模型：理论与方法的跨学科综合（Mental Models: An Interdisciplinary Synthesis of Theory and Methods）—— Natalie A. Jones、Helen Ross、Timothy Lynam、Pascal Perez、Anne Leitch｜JSTOR
- 用户体验设计中的心智模型（Mental Models in User Experience Design）—— Megan Chan 与 Jakob Nielsen｜Nielsen Norman Group
- 熟悉与新颖（Familiar vs Novel）—— Jon Yablonski｜Laws of UX
- 心智模型（Mental Models）—— Dr. Lauren Braithwaite｜The Decision Lab

## 五、奥卡姆剃刀（Occam’s Razor）

> 原文：[Occam’s Razor](https://lawsofux.com/occams-razor/)
{: .prompt-info}

**一句话**：在预测能力同样好的相互竞争的假设中，应当选择假设最少的那个。

### 要点

- 降低复杂性最好的方法，是在一开始就避开它。
- 分析每一个元素，并在不损害整体功能的前提下尽可能多地移除。
- 只有当再没有元素可以移除时，才考虑「完成」。

### 起源

奥卡姆剃刀（又称 Ockham’s razor；拉丁语：lex parsimoniae，「简约法则」）是一条解决问题的原则：当面对一个问题的多个相互竞争的假设性答案时，应当选择做出最少假设的那一个。这一思想归功于 William of Ockham（约 1287—1347），他是一位英国方济各会修士、经院哲学家与神学家。

### 延伸阅读

- 如何运用奥卡姆剃刀而不被割伤（How to Use Occam’s Razor Without Getting Cut）—— Farnam Street
- 用奥卡姆剃刀做设计（Designing with Occam’s Razor）—— Jon Yablonski｜Medium
- 奥卡姆剃刀：最简单的解决方案总是最好的（Occam’s Razor: The Simplest Solution is Always the Best）—— Mads Soegaard｜Interaction Design Foundation
- 复杂性偏误：我们为何偏爱复杂而非简单（Complexity Bias: Why We Prefer Complicated to Simple）—— Farnam Street
- 奥卡姆剃刀：给设计师的一条伟大原则（Occam’s Razor: A Great Principle for Designers）—— Web Designer Depot

## 六、帕累托法则（Pareto Principle）

> 原文：[Pareto Principle](https://lawsofux.com/pareto-principle/)
{: .prompt-info}

**一句话**：帕累托法则指出，对许多事件而言，大约 80% 的结果来自 20% 的原因。

### 要点

- 投入与产出往往并不是均匀分布的。
- 一个庞大的群体中，可能只有少数几个成员对期望的结果有实质贡献。
- 把大部分精力集中在那些能为最多用户带来最大收益的领域。

### 起源

它的起源可以追溯到 Vilfredo Pareto，这位经济学家注意到意大利 80% 的土地由 20% 的人口所拥有。尽管听起来有些模糊，80/20 的思维方式能够为失衡系统的分析提供富有洞见、且可无限适用的视角，其中也包括用户体验策略。

### 延伸阅读

- 好的用户体验不只是减少点击次数（Good UX is not just about minimizing clicks）—— Avi Siegel｜UX Collective
- 用帕累托法则为定量数据排优先级（Prioritize Quantitative Data with the Pareto Principle）—— Evan Sunwall｜Nielsen Norman Group
- 用户体验中的 80/20 法则（The 80/20 Rule in User Experience）—— Arin Bhowmick｜Medium
- 把帕累托法则应用到用户体验上（Applying the Pareto Principle to the User Experience）—— Jeff Sauro｜Measuring U
- 帕累托法则与你的用户体验工作（The Pareto Principle and Your User Experience Work）—— Interaction Design Foundation
- 维基百科条目：帕累托法则（Pareto Principle on Wikipedia）—— Wikipedia

## 七、帕金森定律（Parkinson’s Law）

> 原文：[Parkinson’s Law](https://lawsofux.com/parkinsons-law/)
{: .prompt-info}

**一句话**：任何任务都会不断膨胀，直到耗尽所有可用的时间。

### 要点

- 把完成一项任务所需的时间，限制在用户预期它会花的时间内。
- 把完成任务的实际时长从预期时长中压缩，会改善整体的用户体验。
- 利用自动填充这类功能，在用户于表单中填写关键信息时为他们节省时间。这让购买、预订等操作能够快速完成，同时防止任务膨胀。

### 起源

这一论断由 Cyril Northcote Parkinson 提出，它是 1955 年发表于《The Economist》的一篇幽默随笔首句的一部分，此后在网上被重新发布，并与其它随笔一同收录进《Parkinson’s Law: The Pursuit of Progress》一书（London, John Murray, 1958）。他从自己在英国公务员系统中的丰富经验里提炼出了这句格言。

### 延伸阅读

- 维基百科条目：帕金森定律（Parkinson’s Law on Wikipedia）—— Wikipedia

## 八、波斯特尔定律（Postel’s Law）

> 原文：[Postel’s Law](https://lawsofux.com/postels-law/)
{: .prompt-info}

**一句话**：在接受时保持宽容，在发送时保持保守。

### 要点

- 对用户可能采取的各种操作、或他们可能提供的任何输入，保持共情、灵活与包容。
- 在输入、访问与能力方面预见几乎一切情况，同时提供一个可靠且可访问的界面。
- 我们在设计中能够预见和规划的东西越多，设计就越有韧性。
- 接受来自用户的多样化输入，把该输入转译成符合你要求的形式，为输入划定边界，并向用户提供清晰的反馈。

### 起源

波斯特尔定律（又称稳健性原则）由互联网的早期先驱 Jon Postel 提出。这条法则是针对软件的设计准则，具体涉及 TCP 与网络，其表述是「TCP 实现应遵循稳健性的一般原则：对自己所做的保持保守，对从他人那里接受的保持宽容」。换句话说，向其它机器（或同一机器上的其它程序）发送消息的程序应当完全符合规范；而接收消息的程序，只要含义清晰，就应当接受不符合规范的输入。

### 延伸阅读

- 设计系统与波斯特尔定律（Design Systems and Postel’s Law）—— Mark Boulton
- 稳健性与最小权力（Robustness and Least Power）—— Adactio
- 你的网站有两副面孔（Your Website has Two Faces）—— A List Apart
- 用困难的数据做设计（Design with Difficult Data）—— Steven Garrity
- 稳健性原则（Robustness Principle）—— Wikipedia

## 九、泰斯勒定律（Tesler’s Law）

> 原文：[Tesler’s Law](https://lawsofux.com/teslers-law/)
{: .prompt-info}

**一句话**：泰斯勒定律又称「复杂性守恒定律」，它指出：对任何系统而言，都存在一定数量的、无法被削减的复杂性。

### 要点

- 所有流程都有一个无法被设计消除的复杂性内核，因此它必须由系统或用户来承担。
- 在设计开发阶段处理固有的复杂性，尽可能多地把负担从用户身上卸下来。
- 记住不要为理想化的、理性的用户构建产品与服务，因为人们在现实生活中并不总是理性行事。
- 让指引易于获取并贴合使用情境，以便无论这些活跃的新用户选择走哪条路径（例如带有帮助信息的工具提示），它都能帮到他们。

### 起源

20 世纪 80 年代中期，Larry Tesler 在 Xerox PARC 工作时意识到，用户与应用交互的方式，与应用本身同样重要。Dan Saffer 的《Designing for Interaction》一书收录了一篇对 Larry Tesler 的访谈，其中描述了复杂性守恒定律。这篇访谈在用户体验与交互设计师中广为流传。Larry Tesler 主张，在多数情况下，工程师应当多花一周时间去降低一个应用的复杂性，而不是让数百万用户因为额外的复杂性而多花一分钟使用程序。然而，Bruce Tognazzini 提出，人们会抗拒对其生活中复杂性数量的削减。因此，当一个应用被简化时，用户会开始尝试更复杂的任务。

### 延伸阅读

- 泰斯勒定律（Tesler’s Law [article]）—— Jon Yablonski｜Laws of UX
- 泰斯勒定律：转移复杂性以简化用户体验（Tesler’s Law: Shift Complexity to Simplify UX [video]）—— Lola Famulegun｜Nielsen Norman Group
- 生活为何无法更简单（Why Life Can’t Be Simpler）—— Farnam Street
- 复杂应用的八条设计准则（8 Design Guidelines for Complex Applications）—— Kate Kaplan｜Nielsen Norman Group
- 解读复杂性守恒定律（Explaining the Law of Conservation of Complexity）—— Michael Calleia｜Humanist.co
- 控件即选择（Controls are Choices）—— Dan Saffer｜Medium.com
- 简单被高估了（Simplicity is Overrated）—— Gabriel Colombo｜Marvel
- 没人想用你的产品（Nobody Wants To Use Your Product）—— Goran Peuc｜Smashing Magazine
- 维基百科条目：复杂性守恒定律（Law of Conservation of Complexity on Wikipedia）—— Wikipedia

---

把这一篇的九条法则并排放在一起看，会发现它们从不同方向指向同一件事：让系统迁就人，而不是让人迁就系统。菲茨定律与多赫蒂阈值把这件事量化成了毫秒与像素；雅各布定律与心智模型提醒我们，用户的理解力来自别处，界面只是承接它的地方；奥卡姆剃刀、帕累托法则与帕金森定律谈的是如何替人省力——砍掉不必要的假设，把力气压在少数关键处，别让任务在空转中膨胀；波斯特尔定律与泰斯勒定律则给出了同一条底线的两个侧面：宽容地接收人给出的东西，同时把无法消除的复杂性尽量留在系统这一侧。界面从来不是一个中立的中转站，它的每一处尺寸、延迟与默认值，最终都写成了用户要付出的代价。而「迁就」也不意味着放弃原则：它意味着在每一个可以被量化的细节上，把成本从人这一侧搬到系统那一侧，让用户只需面对任务本身。
