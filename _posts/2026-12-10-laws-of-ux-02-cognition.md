---
title: Laws of UX（二）：认知负荷与行为动机
date: 2026-12-10 09:00:00 +0800
categories: [转载, 设计原则]
tags: [设计原则, 交互设计, 心理学, Laws of UX]
description: 大脑的处理带宽有限：信息如何组块、选择如何变成负担、动机如何被进度与未完成感驱动。
---

大脑的处理带宽是有限的。一次能同时握住的信息只有那么多，一次能比较的选项也只有那么多，超出之后，任务变难、细节被漏掉、人开始感到压迫。这一篇的十条法则，讲的是同一件事的三个侧面：信息如何被组织成可以处理的单位，选择如何从自由变成负担，以及动机如何被进度、未完成感和难度与技能之间的平衡所驱动。

> **转载说明**：本系列整理自 Jon Yablonski 的 Laws of UX（[lawsofux.com](https://lawsofux.com/)），逐条译为中文，版权归原作者所有，每条法则附原文地址，建议对照阅读。
{: .prompt-info}

## 系列目录

1. [感知、注意力与记忆偏差](/posts/laws-of-ux-01-perception/)
2. **认知负荷与行为动机**（本篇）
3. [交互效率、系统与决策](/posts/laws-of-ux-03-interaction/)

---

## 一、组块（Chunking）

> 原文：[Chunking](https://lawsofux.com/chunking/)
{: .prompt-info}

**一句话**：组块是一种过程——把一组信息中零散的片段拆解开来，再按有意义的方式重新组合成一个整体。组块是一个与米勒定律密切相关的心理学概念。

### 要点

- 组块让用户能够轻松地浏览内容。它使用户更容易识别出与自身目标相符的信息，并更快地处理这些信息，从而达成目标。
- 把内容组织成视觉上彼此区分、层次清晰的若干组，可以让设计师使信息的组织方式与人们评估和处理数字内容的方式相吻合。
- 组块可以帮助用户理解内容之间隐含的关系：把内容分成有区分度的模块，用规则把不同的内容分隔开来，并提供层次结构。

### 起源

「组块」一词来自 George A. Miller 于 1956 年发表的一篇著名论文《神奇的数字七，加减二：我们处理信息能力的某些限制》（The Magical Number Seven, Plus or Minus Two: Some Limits on Our Capacity for Processing Information）。当时，信息论刚刚开始被应用于心理学领域；Miller 观察到，人类的某些认知任务符合「通道容量」这一模型——其容量以比特计算大致是一个常数，但短时记忆并不符合该模型。

### 延伸阅读

- 组块如何帮助内容处理（How Chunking Helps Content Processing）—— Kate Moran，Nielsen Norman Group
- 组块（Chunking）—— Interaction Design Foundation
- 为什么内容组块很重要（Why Chunking Content is Important［视频］）—— Kate Moran，Nielsen Norman Group

## 二、认知负荷（Cognitive Load）

> 原文：[Cognitive Load](https://lawsofux.com/cognitive-load/)
{: .prompt-info}

**一句话**：理解一个界面并与它交互所需要耗费的心智资源的总量。认知负荷是一个与米勒定律密切相关的心理学概念。

### 要点

- 当涌入的信息量超过我们可用的空间时，我们在心智上就很难跟上——任务变得更困难，细节被遗漏，我们开始感到不堪重负。
- 内在认知负荷（intrinsic cognitive load）指用户为了随身携带与目标相关的信息、吸收新信息并持续追踪自身目标所付出的努力。
- 外在认知负荷（extraneous cognitive load）指那些占用了资源、却无助于用户理解界面内容的心智加工（例如分散注意力的或不必要的设计元素）。

### 起源

认知负荷理论由 John Sweller 在 20 世纪 80 年代末基于对问题解决的研究提出，在许多方面是对 George Miller 的信息加工理论的扩展。Sweller 主张，教学设计可以被用来降低学习者的认知负荷，这一思路最终凝结为他 1988 年发表的《认知负荷理论、学习困难与教学设计》（Cognitive Load Theory, Learning Difficulty, and Instructional Design）。后来的研究者发展出一种测量「主观心智努力」的方法，而主观心智努力正是认知负荷高低的一个指标。

### 延伸阅读

- 什么是认知负荷？（What Is Cognitive Load?［视频］）—— Maddie Brown，Nielsen Norman Group
- 在 UX 设计中缓解认知过载（Ease Cognitive Overload in UX Design）—— Mailchimp
- 降低认知负荷以最大化可用性（Minimize Cognitive Load to Maximize Usability）—— Kathryn Whitenton，Nielsen Norman Group
- 降低认知负荷的设计原则（Design Principles for Reducing Cognitive Load）—— Jon Yablonski，Laws of UX
- 为更好的用户体验减少认知过载（Reducing Cognitive Overload For A Better User Experience）—— Danny Halarewich，Smashing Magazine

## 三、米勒定律（Miller's Law）

> 原文：[Miller’s Law](https://lawsofux.com/millers-law/)
{: .prompt-info}

**一句话**：普通人只能在短时记忆中保持 7 条（正负 2 条）信息。

### 要点

- 不要用「神奇的数字七」为不必要的设计限制找理由。
- 把内容组织成更小的组块，帮助用户更容易地处理、理解和记忆。
- 记住：短时记忆的容量因人而异，取决于个人已有的知识和所处的情境。

### 示例

**组块（Chunking）**：组块可以组织内容，帮助用户更容易地处理、理解和记忆。

### 起源

1956 年，George Miller 提出，即时记忆的广度和绝对判断的广度都局限在 7 条信息左右。信息的基本单位是比特（bit），也就是在两个等概率的选项之间做出选择所需的数据量。同样地，4 比特信息就是在 16 个二元选项之间做出一次判定（即 4 次连续的二元判断）。混乱开始导致错误判断的那个临界点，就是通道容量。换句话说，通道容量是指在给定的时间段内能够通过某个通道被可靠传输的比特数量。

### 延伸阅读

- 米勒定律、组块与工作记忆的容量（Miller's Law, Chunking, and the Capacity of Working Memory）—— Khan Academy
- 降低认知负荷的设计原则（Design Principles for Reducing Cognitive Load）—— Jon Yablonski，Medium.com
- 神奇的神秘四：工作记忆容量是如何被限制的，以及为什么（The Magical Mystery Four: How is Working Memory Capacity Limited, and Why?）—— Nelson Cowan，NCBI
- 维基百科上的米勒定律（Miller's Law on Wikipedia）—— Wikipedia

## 四、工作记忆（Working Memory）

> 原文：[Working Memory](https://lawsofux.com/working-memory/)
{: .prompt-info}

**一句话**：一个临时存储并操作完成任务所需信息的认知系统。工作记忆是一个与认知负荷密切相关的心理学概念。

### 要点

- 工作记忆在任何时刻只能容纳 4 到 7 个组块的信息，而每个组块会在 20 到 30 秒后消退。我们用它来追踪信息，以便完成任务，但我们常常记不住自己已经看过哪些信息。因此，设计师在向用户展示信息时必须留意这一限制，确保所展示的信息既必要又相关。
- 我们的大脑擅长认出以前见过的东西，却不擅长把新信息保持在随时可用的状态。我们可以通过让用户清楚地知道哪些信息已经看过来支持「识别优于回忆」（例如在视觉上区分已访问的链接、提供面包屑链接）。
- 把记忆的负担交给系统，而不是用户。在必要时，我们可以让关键信息在屏幕与屏幕之间延续传递（例如让比较多个条目变得容易的对照表），从而减轻用户记忆关键信息的负担。

### 起源

「工作记忆」这一术语由 George A. Miller、Eugene Galanter 和 Karl H. Pribram 提出，并在 20 世纪 60 年代被用于那些把心智比作计算机的理论语境中。1968 年，Richard C. Atkinson 和 Richard M. Shiffrin 用这个术语来描述他们所称的「短时存储」（short-term store）。短时存储正是此前用来指称工作记忆的名称。其他曾被提出的名称还包括短时记忆、初级记忆、即时记忆、操作记忆和暂存记忆。短时记忆是指在很短的时段内（以秒计）记住信息的能力。今天，大多数理论家使用工作记忆这一概念来取代或涵盖更早的短时记忆概念，这标志着对「操作信息」而非「仅仅维持信息」的更强强调。

关于工作记忆神经基础的最早实验，可以追溯到一百多年前——当时 Eduard Hitzig 和 David Ferrier 爵士描述了前额叶皮层（PFC）的切除实验；他们由此得出结论：额叶皮层对认知过程而非感觉过程具有重要意义。1935 年和 1936 年，Carlyle Jacobsen 及其同事首次展示了前额叶切除对延迟反应的有害影响。

### 延伸阅读

- 工作记忆与外部记忆（Working Memory and External Memory）—— Raluca Budiu，Nielsen Norman Group
- 工作记忆与外部记忆（Working Memory and External Memory［视频］）—— Raluca Budiu，Nielsen Norman Group
- 为更好的用户体验减少认知过载（Reducing Cognitive Overload For A Better User Experience）—— Danny Halarewich，Smashing Magazine

## 五、选择过载（Choice Overload）

> 原文：[Choice Overload](https://lawsofux.com/choice-overload/)
{: .prompt-info}

**一句话**：人们在面对大量选项时容易被压垮的倾向，常与「选择的悖论」这一说法互换使用。选择过载是一个与希克定律密切相关的心理学概念。

### 要点

- 选项过多会损害用户的决策能力。用户对整个体验的感受，也可能因此受到显著影响。
- 当比较是必要的时候，我们可以通过让相关的条目与需要做决定的选项并排对照（例如定价档位），来避免选择过载。
- 我们可以针对决策过程优化设计来避免选择过载，并避免压垮用户：优先呈现此刻展示给用户的内容（例如精选产品），同时在前端提供缩小选择范围的工具（例如搜索与筛选）。

### 起源

过度选择（overchoice）或选择过载，是这样一种自相矛盾的现象：在种类繁多的选项之间做选择，反而可能对决策过程造成损害。这一术语最早由 Alvin Toffler 在其 1970 年出版的《未来的冲击》（Future Shock）一书中提出。

### 延伸阅读

- 选择的悖论（The Paradox of Choice）—— The Decision Lab
- 选择过载会妨碍用户决策（Choice Overload Impedes User Decision-Making［视频］）—— Alita Kendrick，Nielsen Norman Group
- 简洁胜过选择的泛滥（Simplicity Wins over Abundance of Choice）—— Hoa Loranger，Nielsen Norman Group

## 六、希克定律（Hick's Law）

> 原文：[Hick’s Law](https://lawsofux.com/hicks-law/)
{: .prompt-info}

**一句话**：做出决定所需的时间，随着选项的数量与复杂程度而增加。

### 要点

- 当响应时间至关重要时，尽量减少选项，以缩短决策时间。
- 把复杂的任务拆分成更小的步骤，以降低认知负荷。
- 通过突出推荐选项，避免让用户不堪重负。
- 使用渐进式引导（progressive onboarding），为新用户降低认知负荷。
- 注意不要简化到抽象失真的地步。

### 示例

**Google 首页**：Google 把输入关键词所需的决定压到最少——它去掉了任何可能分散输入关键词这一动作的注意力、或要求额外做决定的内容。

**Apple TV 遥控器**：Apple TV 的遥控器不需要占用大量工作记忆，因此带来的认知负荷要小得多。通过把复杂性转移到电视界面本身，信息可以被有效地组织起来，并在菜单中逐步披露。

**Slack 的渐进式引导**：Slack 没有让用户在忍受几张引导幻灯片之后直接掉进一个功能齐全的应用里，而是用一个机器人来吸引用户，并引导他们在无后果的环境中去学习消息功能。为了避免新用户感到不堪重负，Slack 除了消息输入框之外隐藏了所有功能。一旦用户学会了如何通过 Slackbot 发送消息，他们才会被逐步介绍到更多功能。

### 起源

希克定律（或称希克—海曼定律）得名于 William Edmund Hick 与 Ray Hyman 这对英美心理学家组合。1952 年，两人着手考察存在的刺激数量与个体对任一给定刺激的反应时间之间的关系。如你所料，可供选择的刺激越多，用户决定与哪一个交互所需的时间就越长。被选项轰炸的用户不得不花时间去解读和决定，这等于给了他们并不想要的工作。

### 延伸阅读

- UX 心理学：Google 搜索（UX Psychology: Google Search）—— Jon Yablonski
- 选择过载效应：为什么简洁是完善体验的关键（The Choice Overload Effect: Why simplicity is the key to perfecting your experience）—— Jennifer Clinehens，Medium
- 希克定律：让用户的选择更轻松（Hick's Law: Making the choice easier for users）—— Mads Soegaard，Interaction Design Foundation
- 希克定律——快速决策（Hick's Law — Quick Decision Making）—— Anton Nikolov，Medium.com
- 每位 UI/UX 设计师都需要了解的心理学原则（The Psychology Principles Every UI/UX Designer Needs to Know）—— Thanasis Rigopoulos，Marvel
- 维基百科上的希克定律（Hick's Law on Wikipedia）—— Wikipedia

## 七、活跃用户的悖论（Paradox of the Active User）

> 原文：[Paradox of the Active User](https://lawsofux.com/paradox-of-the-active-user/)
{: .prompt-info}

**一句话**：用户从不阅读手册，而是直接开始使用软件。

### 要点

- 用户往往有动力去完成眼前的即时任务，因此他们不愿意在前期花时间阅读文档。
- 这个悖论之所以存在，是因为如果用户肯花时间去优化系统、去更多地了解系统，从长期看他们其实能节省时间。
- 让引导信息在整个产品体验中随处可及，并把引导设计成贴合使用情境的样子，这样无论这些活跃的新用户选择走哪条路径，引导都能帮到他们（例如带有有用信息的工具提示）。

### 起源

这一概念最早由 Mary Beth Rosson 和 John Carroll 在 1987 年提出，是他们关于交互设计的更大工作《交互界面中的思考：人机交互的认知层面》（Interfacing thought: cognitive aspects of human-computer interaction）的一部分。Rosson 和 Carroll 发现，新用户并不阅读随计算机附送的手册，而是一上手就开始使用，即使这意味着会犯错、会撞上障碍。

### 延伸阅读

- 为活跃用户设计引导（Onboarding for Active Users）—— Jon Yablonski，Laws of UX
- 活跃用户的悖论（Paradox of the Active User）—— Nielsen Norman Group
- 活跃用户的悖论（Paradox of the Active User［PDF］）—— ResearchGate
- 活跃用户的悖论（The Paradox of Active Users［PDF］）—— ResearchGate

## 八、蔡格尼克效应（Zeigarnik Effect）

> 原文：[Zeigarnik Effect](https://lawsofux.com/zeigarnik-effect/)
{: .prompt-info}

**一句话**：人们对未完成或被打断的任务，记忆要好于对已完成任务的记忆。

### 要点

- 通过提供明确的指示信号，让用户知道还有更多内容，从而邀请用户去发现内容。
- 朝着目标提供人为制造的进展，有助于确保用户更有可能拥有完成该任务的动机。
- 提供清晰的进度指示，以激励用户完成任务。

### 起源

Bluma Wulfovna Zeigarnik（1900—1988）是一位苏联心理学家与精神病学家，也是柏林实验心理学学派与维果茨基（Vygotsky）学圈的成员。她发现了蔡格尼克效应，并为第二次世界大战后苏联把实验精神病理学确立为一门独立学科作出了贡献。20 世纪 20 年代，她做了一项关于记忆的研究，在研究中比较了与未完成任务和已完成任务相关的记忆。她发现，未完成的任务比已成功完成的任务更容易被记住。这就是今天所说的蔡格尼克效应。后来她开始在高阶神经活动研究所工作，也正是在那里，她遇到了影响她至深的维果茨基，并成为其科学家圈子的成员。同样是在那里，Zeigarnik 创建了心理学系。那段时间里，Zeigarnik 因其心理学研究于 1983 年获得 Lewin 纪念奖。

### 延伸阅读

- 如何在 UX 中运用蔡格尼克效应（How to Use the Zeigarnik Effect in UX）—— Feifei Liu，Nielsen Norman Group
- 禀赋式进展效应：让用户赢在起跑线（Endowed progress effect: Give your users a head start）—— Canvs Editorial，UX Collective
- 移动终点线：目标梯度假设（Moving the Finish Line: The Goal Gradient Hypothesis）—— Farnam Street
- 蔡格尼克效应：为什么把事情留在未完成状态如此难受（The Zeigarnik Effect: Why it is so hard to leave things incomplete）—— Abhishek Chakraborty，Medium.com
- 蔡格尼克效应（Zeigarnik Effect）—— Coglode
- 维基百科上的蔡格尼克效应（Zeigarnik Effect on Wikipedia）—— Wikipedia

## 九、目标梯度效应（Goal-Gradient Effect）

> 原文：[Goal-Gradient Effect](https://lawsofux.com/goal-gradient-effect/)
{: .prompt-info}

**一句话**：越接近目标，趋近目标的倾向就越强。

### 要点

- 用户离完成任务越近，他们奔向终点的速度就越快。
- 朝着目标提供人为制造的进展，有助于确保用户更有可能拥有完成该任务的动机。
- 提供清晰的进度指示，以激励用户完成任务。

### 起源

目标梯度假设最初由行为主义者 Clark Hull 于 1932 年提出，它指出：趋近某一目标的倾向会随着与该目标距离的缩短而增强。在一项检验该假设的经典实验中，Hull（1934）发现，直道上的老鼠从起点箱奔向食物的过程中会越跑越快。尽管目标梯度假设已经在动物身上得到了广泛研究（例如 Anderson 1933；Brown 1948；综述参见 Heilizer 1977），但它对人类行为与决策的含义却研究不足。此外，这一问题对奖励计划（reward programs，以下简称 RP）以及其他类型的动机系统（例如 Deighton 2000；Hsee、Yu 与 Zhang 2003；Kivetz 2003；Lal 与 Bell 2003）中的跨期消费者行为，既具有重要的理论意义，也具有重要的实践意义。

### 延伸阅读

- Uber 如何用心理学完善其客户体验（How Uber uses psychology to perfect their customer experience）—— Jennifer Clinehens，Choice Hacking
- 移动终点线：目标梯度假设（Moving the Finish Line: The Goal Gradient Hypothesis）—— Farnam Street
- 用目标梯度效应为动机而设计（Designing for motivation with the goal-gradient effect）—— Ian Batterbee，UX Collective
- 目标梯度假设的复活：购买加速、虚幻的目标进展与客户留存（The Goal-Gradient Hypothesis Resurrected: Purchase Acceleration, Illusionary Goal Progress, and Customer Retention）—— Ran Kivetz、Oleg Urminsky、Yuhuang Zheng，uchicago.edu
- 完成百分比进度指示器对于人机界面的重要性（The importance of percent-done progress indicators for computer-human interfaces）—— Brad A. Myers，Carnegie Mellon University

## 十、心流（Flow）

> 原文：[Flow](https://lawsofux.com/flow/)
{: .prompt-info}

**一句话**：一个人从事某项活动时完全沉浸其中的心理状态——充满能量的专注、全情投入，以及在活动过程中的享受感。

### 要点

- 心流出现在任务难度与完成该任务的技能水平之间取得平衡的时候。它的特征是对当下的强烈而专注的注意力，并伴随一种完全的掌控感。
- 过于困难的任务会导致挫败感加剧，而过于简单的任务则会导致厌倦。要找到恰当的平衡，需要让挑战与用户的技能相匹配。
- 为心流而设计，要提供必要的反馈，使用户知道已经完成了什么动作、取得了什么成果。
- 通过消除一切不必要的摩擦来优化效率与系统响应性，并让内容与功能可被发现，以避免用户与界面脱节。

### 起源

心流由心理学家 Mihály Csíkszentmihályi 于 1975 年提出，此后被广泛引用到各个领域（在作业治疗领域尤为被认可），尽管这一概念据说以其他名称存在已有数千年之久。

### 延伸阅读

- 创造心流的 3 条设计原则（The 3 design principles for creating flow）—— Rahul Vohra，Superhuman
- 为心流而设计（Designing For Flow）—— Jim Ramsey，A List Apart
- 在 UX 设计中达成心流的 7 个步骤（7 Steps to Achieving Flow in UX Design）—— Elaine Tran，UX Collective
- 超越任务完成：设计中的心流（Beyond Task Completion: Flow in Design）—— Dana Chisnell，UX Magazine

---

这十条法则的落点其实是同一个：人的注意力与工作记忆都是稀缺资源。组块、米勒定律与工作记忆解释了这些资源如何被切分与占用；选择过载、希克定律与活跃用户的悖论说明了当资源被过度索取时，人会如何直接跳过理解、凭着直觉硬走；蔡格尼克效应、目标梯度效应与心流则从另一侧说明，动机并不来自更强的意志，而来自可见的进度、恰当的距离与匹配的难度。下一篇转向更外部的一层：时间、操作与系统本身的效率——Doherty 阈值、菲茨定律、雅各布定律、奥卡姆剃刀，以及那些决定一个界面是否「顺手」的交互约束。
