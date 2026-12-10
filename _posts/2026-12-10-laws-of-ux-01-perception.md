---
title: Laws of UX（一）：感知、注意力与记忆偏差
date: 2026-12-10 08:00:00 +0800
categories: [转载, 设计原则]
tags: [设计原则, 交互设计, 心理学, Laws of UX]
description: 人如何感知界面、注意力如何被吸引与过滤、记忆如何被首尾与高峰左右——10 条法则的完整译文。
---

界面的第一印象往往在理解之前就已形成：好看的东西被默认为好用，安静的东西被自动过滤。这一篇的十条法则，说的正是人如何感知界面、注意力如何被吸引又被过滤、记忆如何被开头结尾与情绪高峰悄然改写。

> **转载说明**：本系列整理自 Jon Yablonski 的 Laws of UX（[lawsofux.com](https://lawsofux.com/)），逐条译为中文，版权归原作者所有，每条法则附原文地址，建议对照阅读。
{: .prompt-info}

## 系列目录

1. **感知、注意力与记忆偏差**（本篇）
2. [认知负荷与行为动机](/posts/laws-of-ux-02-cognition/)
3. [交互效率、系统与决策](/posts/laws-of-ux-03-interaction/)

---

## 一、审美-可用性效应（Aesthetic-Usability Effect）

> 原文：[Aesthetic-Usability Effect](https://lawsofux.com/aesthetic-usability-effect/)
{: .prompt-info}

**一句话**：用户常常会把视觉上令人愉悦的设计，感知为更具可用性的设计。

### 要点

- 令人愉悦的设计会在人脑中引发积极的反应，并使人相信这个设计实际上运转得更好。
- 当一款产品或服务的设计足够美观时，人们对轻微的可用性问题会更加宽容。
- 视觉上讨喜的设计可能掩盖可用性问题，使这些问题在可用性测试过程中难以被发现。

### 起源

审美-可用性效应最早于 1995 年在人机交互领域得到研究。日立设计中心（Hitachi Design Center）的研究者 Masaaki Kurosu 与 Kaori Kashimura 制作了自动取款机界面的 26 种变体，请 252 名研究参与者分别就易用性与审美吸引力两个维度，对每一种设计进行评分。他们发现，参与者对审美吸引力的评分与「感知到的易用性」之间的相关性，比审美吸引力评分与「实际的易用性」之间的相关性更强。Kurosu 与 Kashimura 由此得出结论：无论界面本身是什么，用户都会强烈地受到其美观程度的影响，哪怕他们主观上正试图评估系统底层的功能表现。

### 延伸阅读

- 审美-可用性效应（The Aesthetic-Usability Effect）—— Kate Moran，Nielsen Norman Group
- 审美可用性效应，以及外观与功能之间的优先级取舍（The Aesthetic Usability Effect and Prioritizing Appearance vs. Functionality）—— Kathryn Whitenton，Nielsen Norman Group
- 审美可用性效应（Aesthetic Usability Effect）—— 维基百科
- 审美-可用性效应：为什么好看的产品会比「好用但不好看」的产品更受偏爱（The Aesthetic-Usability Effect: Why Beautiful-Looking Products are Preferred Over Usable-But-Not-Beautiful Ones）—— Abhishek Chakraborty，Medium
- 关于积极情绪及其对认知之影响的神经心理学理论（A Neuropsychological Theory of Positive Affect and Its Influence on Cognition）—— F. Gregory Ashby

## 二、选择性注意（Selective Attention）

> 原文：[Selective Attention](https://lawsofux.com/selective-attention/)
{: .prompt-info}

**一句话**：选择性注意是把注意力只集中到环境中一部分刺激上的过程——通常只集中在那些与我们的目标相关的刺激上。

选择性注意是一个心理学概念，与冯·雷斯托夫效应（Von Restorff Effect）密切相关。

### 要点

- 人们常常会过滤掉与自己无关的信息。这样做是为了把注意力维持在对手头任务重要或相关的信息上。设计师必须引导用户的注意力，避免用户被信息淹没或被打断，并帮助用户找到相关的信息或可执行的操作。
- 横幅盲视（Banner Blindness）是选择性注意的一个典型现象：网站的访问者会有意识地或无意识地忽略那些看起来像横幅广告的信息。用户已经学会忽略那些与广告相似、靠近广告、或出现在传统上专门用于投放广告的位置上的内容。要避免混淆，就不要把内容的样式做得像广告，也不要把内容与广告放进同一个视觉区域。
- 变化盲视（Change Blindness）是选择性注意的另一个典型现象：当界面中发生了显著的变化，却因为人类注意力的局限以及缺少足够强的提示线索而没有被察觉时，变化盲视就发生了。要避免这种情况，请检查你的设计中是否存在同时发生、并且可能互相分散注意力的竞争性变化。

### 起源

选择性注意理论起源于 20 世纪中叶，当时研究者试图理解人类如何处理来自环境的信息。这一理论通过若干关键贡献逐步发展起来：

- 唐纳德·布罗德本特（Donald Broadbent）的过滤理论（1958）：布罗德本特提出了第一个关于选择性注意的完整模型，即过滤理论。他认为存在一个注意的「瓶颈」，在任一时刻只允许有限的信息被加工。按照这一模型，信息首先依据物理特征被过滤，然后才进行语义层面的加工。
- 谢里（Cherry）的鸡尾酒会效应（1953）：E. Colin Cherry 就「鸡尾酒会现象」开展了奠基性的工作，他使用双耳分听任务，研究人如何选择性地注意一个听觉通道、同时忽略其他通道。
- 安妮·特雷斯曼（Anne Treisman）的衰减模型（1960）：特雷斯曼对布罗德本特的理论作了细化，提出未被注意的信息并不是被完全阻断，而是被衰减。这使得「某些未被注意的信息仍然能够得到加工」这一现象得到了解释。
- 多伊奇与多伊奇（Deutsch and Deutsch）的晚期选择理论（1963）：这一理论提出，所有感觉信息都会先被完整地加工至意义层面，然后才发生选择，这与布罗德本特的早期选择模型形成对照。

这些理论的发展既由实际关切驱动，也由理论兴趣驱动。例如，麦克沃思（Mackworth）在 1950 年关于警觉性的研究，其动机来自对第二次世界大战期间雷达操作员表现的担忧。从 20 世纪 50 年代到 70 年代，注意力的研究从以听觉任务为主转向了视觉任务。这一时期还出现了容量理论，例如卡尼曼（Kahneman，1973）的模型，它把注意力视为一种可以在不同任务之间分配的有限资源。这些早期的理论与实验为今天我们对于选择性注意的理解奠定了基础，并且至今仍在影响着认知心理学与神经科学的研究。

### 延伸阅读

- 用户体验中的变化盲视：定义（Change Blindness in UX: Definition）—— Raluca Budiu，Nielsen Norman Group
- 重访横幅盲视：用户在移动端与桌面端如何躲避广告（Banner Blindness Revisited: Users Dodge Ads on Mobile and Desktop）—— Kara Pernice，Nielsen Norman Group
- 我们如何运用选择性注意来过滤信息并保持专注（How We Use Selective Attention to Filter Information and Focus）—— Kendra Cherry, MSEd，VerywellMind
- 隧道视野与选择性注意（Tunnel Vision and Selective Attention）—— Jakob Nielsen，Nielsen Norman Group

## 三、冯·雷斯托夫效应（Von Restorff Effect）

> 原文：[Von Restorff Effect](https://lawsofux.com/von-restorff-effect/)
{: .prompt-info}

**一句话**：冯·雷斯托夫效应又称孤立效应（Isolation Effect），它预测当多个相似的物体同时存在时，那个与其余物体不同的物体最有可能被记住。

### 要点

- 让重要的信息或关键的操作在视觉上具有区分度。
- 在对视觉元素施加强调时要有所克制，以免它们相互竞争，并确保被凸显的项目不会被误认为广告。
- 不要只依赖颜色来传达对比，从而把色觉缺陷者或低视力用户排除在外。
- 在使用动效来传达对比时，要仔细考虑对运动敏感的用户。

### 起源

这一理论由德国精神科医生与儿科医生 Hedwig von Restorff（1906–1962）提出。在她 1933 年的研究中，她发现：当向参与者呈现一份在类别上彼此相似的条目清单、而清单中只有一个独特的、被隔离出来的条目时，参与者对这个条目的记忆会更好。

### 延伸阅读

- 设计中的心理学（第一部分）（Psychology in Design (Part 1)）—— Andri Budzinskiy，Medium.com
- 每位 UI/UX 设计师都需要知道的心理学原则（The Psychology Principles Every UI/UX Designer Needs to Know）—— Thanasis Rigopoulos，Marvel
- 维基百科上的冯·雷斯托夫效应（Von Restorff Effect on Wikipedia）—— 维基百科
- 优越的模式加工是演化形成的人类大脑之本质（Superior pattern processing is the essence of the evolved human brain）—— Mark P. Mattson
- 工作记忆与注意——一个概念性分析与综述（Working Memory and Attention – A Conceptual Analysis and Review）—— Klaus Oberauer

## 四、序列位置效应（Serial Position Effect）

> 原文：[Serial Position Effect](https://lawsofux.com/serial-position-effect/)
{: .prompt-info}

**一句话**：用户有一种倾向，会最好地记住一系列事物中的第一项与最后一项。

### 要点

- 把最不重要的条目放在列表中部可能是有益的，因为这些条目往往较少被存入长时记忆与工作记忆。
- 在导航之类的元素中，把关键操作放在最左侧与最右侧，可以提升记忆效果。

### 起源

序列位置效应这一术语由赫尔曼·艾宾浩斯（Herman Ebbinghaus）提出，它描述的是一个条目在序列中所处的位置如何影响回忆的准确度。其中涉及的两个概念——首因效应（primacy effect）与近因效应（recency effect）——解释了为什么出现在序列开头与序列结尾的条目，会比出现在列表中部的条目被更准确地回忆起来。苹果（Apple）、美国艺电（Electronic Arts）与耐克（Nike）等成功公司的许多流行设计，都体现了对序列位置效应的运用，以创造更好的用户体验。

### 延伸阅读

- 序列位置效应：如何打造更好的用户界面（Serial Position Effect: How to Create Better User Interfaces）—— Euphemia Wong，Interaction Design Foundation
- 序列位置效应：为什么 ABC 与 XYZ 在所有字母中最突出（The Serial Position Effect: Why ABC and XYZ Stand Out the Most Among All the Alphabets）—— Abhishek Chakraborty，Medium.com
- 设计中的心理学（第一部分）（Psychology in Design (Part 1)）—— Andri Budzinskiy，Medium.com
- 维基百科上的序列位置效应（Serial Position Effect on Wikipedia）—— 维基百科

## 五、峰终定律（Peak-End Rule）

> 原文：[Peak-End Rule](https://lawsofux.com/peak-end-rule/)
{: .prompt-info}

**一句话**：人们评判一段体验，很大程度上取决于他们在体验的峰值时刻与结束时刻的感受，而不是体验中每一个瞬间的总和或平均值。

峰终定律是一个心理学概念，与认知偏差（Cognitive Bias）密切相关。

### 要点

- 密切关注用户旅程中最强烈的时刻以及最后的时刻（也就是「终点」）。
- 找出你的产品最有帮助、最有价值或最有趣的时刻，并针对这些时刻进行设计，让最终用户感到愉悦。
- 记住，人们对负面体验的回忆比正面体验更鲜明。

### 案例

**Mailchimp**

Mailchimp 明白这是一个重要的时刻，对首次使用的用户尤其如此，因此它没有止步于呈现一个简单的确认弹窗。通过插图、细微的动效以及幽默感注入一丝品牌性格，这个工具化解了一个原本可能令人紧张的时刻。

**Uber**

负面事件同样会构成情绪上的峰值，并且会影响用户对一段体验的持久印象。通过关注人们对时间与等待的感知，Uber 得以降低下单后被取消的比例，并避免了在使用其服务过程中很容易形成的负面情绪峰值。

### 起源

1993 年，由卡尼曼（Kahneman）、弗雷德里克森（Fredrickson）、Charles Schreiber 与 Donald Redelmeier 共同完成的一项题为《当更多痛苦比更少痛苦更受欢迎：添加一个更好的结尾》（When More Pain Is Preferred to Less: Adding a Better End）的研究，为峰终定律提供了开创性的证据。参与者被安排经历同一段不愉快体验的两种不同版本。第一次试验中，被试将一只手浸入 14°C 的水中持续 60 秒。第二次试验中，被试将另一只手浸入 14°C 的水中持续 60 秒，随后继续浸泡额外 30 秒，在此期间水温被升高到 15°C。之后，被试可以在两次试验中选择一次重复。与时间单调性（temporal monotonicity）的规律相反，被试更愿意重复第二次试验，尽管那意味着更长时间地暴露在不舒适的温度中。卡尼曼等人由此得出结论：「被试选择较长的那次试验，仅仅是因为他们更喜欢对它的记忆，而不是另一种选择（或者说，对它的不喜欢程度更低）。」

### 延伸阅读

- 峰终定律（Peak–End Rule）—— Jon Yablonski
- Uber 如何运用心理学完善其客户体验（How Uber uses psychology to perfect their customer experience）—— Jennifer Clinehens，Medium
- 峰终定律：印象如何变成记忆（The Peak–End Rule: How Impressions Become Memories）—— Lexie Kane，Nielsen Norman Group
- 什么是峰终理论？一位心理学家解释我们的记忆如何欺骗我们（What is Peak-End Theory? A Psychologist Explains How Our Memory Fools Us）—— Positive Psychology
- 我们的记忆与我们的体验有何不同？（How do our memories differ from our experiences?）—— The Decision Lab
- 峰终定律（Peak–End Rule）—— 维基百科
- 当更多痛苦比更少痛苦更受欢迎：添加一个更好的结尾（When More Pain Is Preferred to Less: Adding a Better End）—— Daniel Kahneman、Barbara L. Fredrickson、Charles A. Schreiber、Donald A. Redelmeier
- 对愉悦体验的评估：峰终定律（Evaluations of pleasurable experiences: The peak-end rule）—— Amy M. Do、Alexander V. Rupert、George Wolford

## 六、邻近法则（Law of Proximity）

> 原文：[Law of Proximity](https://lawsofux.com/law-of-proximity/)
{: .prompt-info}

**一句话**：彼此靠近、彼此邻近的物体，往往会被人归为一组。

### 要点

- 邻近性有助于在附近的物体之间建立关系。
- 距离很近的元素会被感知为具有相似的功能或特征。
- 邻近性帮助用户更快、更高效地理解和组织信息。

### 案例

**Google 搜索结果**

谷歌搜索结果页上每一条结果之间的间距，既有助于提升整个页面的可扫读性，也有效地把每一条结果归组为一个相互关联的信息集群。

### 起源

分组原则（或称格式塔分组法则）是心理学中的一组原则，最初由格式塔心理学家提出，用来解释这样一种观察：人类会自然而然地把物体感知为有组织的图案与对象，这一原则被称为布拉格南斯（Prägnanz）。格式塔心理学家认为，这些原则之所以存在，是因为心智具有一种天生的倾向，会依据某些规则在刺激物中寻找图案。这些原则被归纳为五个类别：邻近（Proximity）、相似（Similarity）、连续（Continuity）、闭合（Closure）与连通（Connectedness）。

### 延伸阅读

- 设计的格式塔原则——邻近性（Gestalt Principles of Design — Proximity）—— Chris Butler
- 视觉设计中的邻近原则（Proximity Principle in Visual Design）—— Aurora Harley，Nielsen Norman Group
- 邻近、统一连通与延续法则（Laws of Proximity, Uniform Connectedness, and Continuation）—— Mads Soegaard，Interaction Design Foundation
- 每位 UI/UX 设计师都需要知道的心理学原则（The Psychology Principles Every UI/UX Designer Needs to Know）—— Thanasis Rigopoulos，Marvel
- 设计原则：视觉感知与格式塔诸原则（Design Principles: Visual Perception And The Principles Of Gestalt）—— Steven Bradley，Smashing Magazine

## 七、相似法则（Law of Similarity）

> 原文：[Law of Similarity](https://lawsofux.com/law-of-similarity/)
{: .prompt-info}

**一句话**：人的眼睛倾向于把彼此相似的元素感知为一个完整的画面、形状或组群，即使这些元素本身是分离的。

### 要点

- 在视觉上彼此相似的元素，会被感知为相互关联。
- 颜色、形状、大小、方向与运动，都可以暗示某些元素属于同一组，并且很可能共享相同的含义或功能。
- 要确保链接与导航系统在视觉上与普通的文本元素区分开来。

### 起源

分组原则（或称格式塔分组法则）是心理学中的一组原则，最初由格式塔心理学家提出，用以解释人类为何会自然而然地把物体感知为有组织的图案与对象，这一原则即布拉格南斯。格式塔心理学家主张，这些原则之所以成立，是因为心智天生就倾向于按照某些规则去感知刺激物中的图案。这些原则被划分为五个类别：邻近、相似、连续、闭合与连通。

### 延伸阅读

- 设计的格式塔原则——相似性（Gestalt Principles of Design — Similarity）—— Chris Butler
- 视觉设计中的相似原则（Similarity Principle in Visual Design）—— Aurora Harley，Nielsen Norman Group
- 相似法则——格式塔原则（The Law of Similarity - Gestalt Principles）—— Interaction Design Foundation，Mads Soegaard
- 设计原则：视觉感知与格式塔诸原则（Design Principles: Visual Perception And The Principles Of Gestalt）—— Steven Bradley，Smashing Magazine

## 八、共同区域法则（Law of Common Region）

> 原文：[Law of Common Region](https://lawsofux.com/law-of-common-region/)
{: .prompt-info}

**一句话**：如果若干元素共享一个边界清晰的区域，人们便倾向于把它们感知为同一组。

### 要点

- 共同区域能建立清晰的结构，帮助用户快速而有效地理解元素与区块之间的关系。
- 为一个元素或一组元素添加边框，是创建共同区域的一种简便方法。
- 共同区域也可以通过为某个元素或某组元素定义背景来创建。

### 起源

分组原则（或格式塔分组法则）是心理学中的一组原则，最早由格式塔心理学家提出，用来解释人为何会自然地把物体感知为有组织的图案与对象，这一原则被称为布拉格南斯。格式塔心理学家认为，这些原则之所以存在，是因为心灵具有一种内在倾向，会依据特定规则在刺激物中辨认出图案。这些原则被组织为五个类别：邻近、相似、连续、闭合与连通。

### 延伸阅读

- 共同区域原则：容器如何创造分组（The Principle of Common Region: Containers Create Groupings）—— Aurora Harley，Nielsen Norman Group
- 设计原则：视觉感知与格式塔诸原则（Design Principles: Visual Perception And The Principles Of Gestalt）—— Steven Bradley，Smashing Magazine
- 格式塔原则（Gestalt principles）—— Scholarpedia

## 九、统一连通法则（Law of Uniform Connectedness）

> 原文：[Law of Uniform Connectedness](https://lawsofux.com/law-of-uniform-connectedness/)
{: .prompt-info}

**一句话**：在视觉上相互连接的元素，会被感知为比没有连接的元素关系更紧密。

### 要点

- 把性质相似的功能归为一组，使它们在视觉上通过颜色、线条、边框或其他形状连接起来。
- 另一种做法是，使用一种可感知的连接参照（线条、箭头等）从一个元素指向下一个元素，同样可以建立视觉上的连接。
- 用统一连通性来展示上下文，或强调相似条目之间的关系。

### 案例

**Google 搜索结果**

在谷歌的搜索结果中可以看到统一连通法则：视频、「精选摘要」等特定条目被边框包围。这个边框在视觉上把其中的内容联结起来，同时也让它与其他结果区分开来，从而赋予它略高的优先级。

### 起源

分组原则（或格式塔分组法则）是心理学中的一组原则，最初由格式塔心理学家提出，用以解释这样一个观察结果：人类会自然而然地把物体感知为有组织的图案与对象，这一原则被称为布拉格南斯。格式塔心理学家论证说，这些原则之所以存在，是因为心智拥有一种与生俱来的倾向，会基于某些规则去感知刺激物中的图案。这些原则被归纳为五个类别：邻近、相似、连续、闭合与连通。

### 延伸阅读

- 感知的格式塔原则（Gestalt Principles of Perception）—— Andy Rutledge
- 邻近、统一连通与延续法则（Laws of Proximity, Uniform Connectedness, and Continuation）—— Interaction Design Foundation，Mads Soegaard
- 设计原则：视觉感知与格式塔诸原则（Design Principles: Visual Perception And The Principles Of Gestalt）—— Steven Bradley，Smashing Magazine

## 十、布拉格南斯法则（Law of Prägnanz）

> 原文：[Law of Prägnanz](https://lawsofux.com/law-of-pr%C3%A4gnanz/)
{: .prompt-info}

**一句话**：人们会把模糊或复杂的图像感知与解释为尽可能简单的形式，因为这种解释所需的认知投入对我们而言最少。

### 要点

- 人的眼睛喜欢在复杂的形状中寻找简洁与秩序，因为这样可以避免我们被信息淹没。
- 研究证实，相比复杂的图形，人们能够更好地对简单的图形进行视觉加工并加以记忆。
- 人的眼睛会通过把复杂的形状转化为一个单一、统一的形状，来简化它们。

### 起源

1910 年，心理学家马克斯·韦特海默（Max Wertheimer）在观察铁路道口上一系列灯光依次亮起又熄灭时获得了一个洞见。那景象类似于环绕电影院招牌的一圈灯泡依次闪烁。在观察者看来，仿佛有一盏单独的灯沿着招牌移动，从一只灯泡行进到下一只灯泡；而实际上，那只是一系列灯泡在依次亮灭，灯光根本没有移动。这一观察引出了一组关于我们如何视觉感知物体的描述性原则。这些原则几乎构成了设计师在图形层面所做的一切工作的核心。

### 延伸阅读

- 设计原则：视觉感知与格式塔诸原则（Design Principles: Visual Perception And The Principles Of Gestalt）—— Steven Bradley，Smashing Magazine
- 图形/背景、布拉格南斯、闭合与共同命运诸法则（The Laws of Figure/Ground, Prägnanz, Closure, and Common Fate）—— Mads Soegaard，Interaction Design Foundation

---

到这里，关于「看见」的部分结束了：界面是否好看决定了用户愿不愿意宽容，注意力只肯停留在与自己目标相关的少数线索上，而记忆则被首尾的位置与情绪的高峰悄悄剪辑过。这十条法则解释的是感知与记忆如何先于理性判断发生。下一篇将转向另一侧——当信息真正进入头脑之后，有限的认知资源如何被消耗，以及人究竟凭什么愿意付出努力。
