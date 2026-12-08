# 第11章 需求建模：行为、模式与Web和移动应用

> 来源：`wu-hao-ze 软件工程\课件\Chapter_11-new.pdf`；共 34 页。正文为本地模型中文译文，专业术语已统一；每页附原文和原始页面供核对。图中的英文保留在原始图像中。

## 页码导航

[第1页](#第1页) · [第2页](#第2页) · [第3页](#第3页) · [第4页](#第4页) · [第5页](#第5页) · [第6页](#第6页) · [第7页](#第7页) · [第8页](#第8页) · [第9页](#第9页) · [第10页](#第10页) · [第11页](#第11页) · [第12页](#第12页) · [第13页](#第13页) · [第14页](#第14页) · [第15页](#第15页) · [第16页](#第16页) · [第17页](#第17页) · [第18页](#第18页) · [第19页](#第19页) · [第20页](#第20页) · [第21页](#第21页) · [第22页](#第22页) · [第23页](#第23页) · [第24页](#第24页) · [第25页](#第25页) · [第26页](#第26页) · [第27页](#第27页) · [第28页](#第28页) · [第29页](#第29页) · [第30页](#第30页) · [第31页](#第31页) · [第32页](#第32页) · [第33页](#第33页) · [第34页](#第34页)

## 第1页

本页为封面或图示页，参见下方原始页面。

<details>
<summary>查看本页原文与图示</summary>

![原课件第1页](assets/第11章-需求建模：行为、模式与Web和移动应用/001.png)

### 提取原文

</details>

## 第2页

在讨论第9章和第10章中基于情景的类模型和功能模型后,可以合理地问道,“这些需求模型的表示方法还不够充分吗?”

唯一的合理答案是,“这要看情况。”

对于某些类型的软件,用例可能是唯一需要的需求建模表示.对另一些国家来说,可以选择面向对象方法,并可以开发基于类的模型。但在其他情况下,复杂的应用程序需求可能要求审查一个应用程序如何因外部事件而发生行为

<details>
<summary>查看本页原文与图示</summary>

![原课件第2页](assets/第11章-需求建模：行为、模式与Web和移动应用/002.png)

### 提取原文

After our discussion of scenario-based,class-based model and function model in Chapters 9 and 10, it’s reasonable to ask, “Aren’t those requirement modeling representations enough?”

The only reasonable answer is, “That depends.”

For some types of software, the use case may be the only requirements modeling representation that is required. For others, an object-oriented approach is chosen and class-based models may be developed. But in other situations,complex application requirements may demand an examination of how an application behaves as a consequence of external events

</details>

## 第3页

在本章中,每个模型都补充了第9章和第10章讨论的基于情景的类模型和功能模型。

行为模型描绘了系统状态及其类以及事件对这些状态的影响.

基于模式的模型化利用了现有的域知识来方便需求分析.

WebApp 需求模型特别适应于内容的表达,交互,功能,和配置相关的需求.

### 11.1 创建行为模型

行为模型表明软件将如何应对外部事件或刺激。要创建模型,您应该执行以下步骤:(1)评价所有 用例 以充分理解

<details>
<summary>查看本页原文与图示</summary>

![原课件第3页](assets/第11章-需求建模：行为、模式与Web和移动应用/003.png)

### 提取原文

In this chapter, Each of these modeling representations supplements the scenario-based ,class-based model and function model discussed in Chapters 9 and 10.

Behavioral modeling depicts the states of the system and its classes and the impact of events on these states.

Pattern-based modeling makes use of existing domain knowledge to facilitate requirements analysis.

WebApp requirements models are especially adapted for the representation of content, interaction, function, and configurationrelated requirements.

11.1 CREATING A BEHAVIORAL MODEL

The behavioral model indicates how software will respond to external events or stimuli.To create the model, you should perform the following steps: (1) evaluate all use cases to fully understand

</details>

## 第4页

系统内部的相互作用顺序, (2) 识别驱动相互作用序列的事件,并了解这些事件与特定对象的关系, (3)为每个 用例 创建序列, (4)为系统或类建立 状态图, (5)审查行为模型以验证准确性和一致性.

下文各节将讨论每个步骤。

### 11.2 利用用例识别事件

事件不是已经交换的信息,而是已经交换的信息。

以用例方案表示事件。应为每项活动确定参与者;应注意所交换的信息,并列出任何条件或限制。

一旦确定所有活动,将分配给非政府组织。

<details>
<summary>查看本页原文与图示</summary>

![原课件第4页](assets/第11章-需求建模：行为、模式与Web和移动应用/004.png)

### 提取原文

the sequence of interaction within the system, (2) identify events that drive the interaction sequence and understand how these events relate to specific objects, (3) create a sequence for each use case, (4) build a state diagram for the system or classes, and (5) review the behavioral model to verify accuracy and consistency.

Each of these steps is discussed in the sections that follow.

11.2 IDENTIFYING EVENTS WITH THE USE CASE

An event is not the information that has been exchanged, but rather the fact that information has been exchanged.

By the use case scenario to indicate events. An actor should be identified for each event; the information that is exchanged should be noted, and any conditions or constraints should be listed.

Once all events have been identified, they are allocated to the

</details>

## 第5页

涉及的物体。对象可以负责生成事件(例如,屋主生成密码输入的事件)或识别发生在别处的事件(例如,ControlPanel识别密码比较事件二进制的结果).

### 11.3 状态表示

在行为建模方面,必须考虑两种不同的状态特征: (1)每个类的状态作为系统履行其功能; (2)系统在系统履行其功能时从外部观察到的系统状态.

讨论了两种不同的行为表现.第一种表示一个个体类如何根据外部事件改变状态,第二种表示软件作为时间函数的行为.

<details>
<summary>查看本页原文与图示</summary>

![原课件第5页](assets/第11章-需求建模：行为、模式与Web和移动应用/005.png)

### 提取原文

objects involved. Objects can be responsible for generating events (e.g., Homeowner generates the password entered event) or recognizing events that have occurred elsewhere (e.g., ControlPanel recognizes the binary result of the password compared event).

11.3 STATE REPRESENTATIONS

In the context of behavioral modeling, two different characterizations of states must be considered: (1) the state of each class as the system performs its function and (2) the state of the system as observed from the outside as the system performs its function.

Two different behavioral representations are discussed. The first indicates how an individual class changes state based on external events and the second shows the behavior of the software as a function of time.

</details>

## 第6页

状态图为分析类:

一个行为模型的一个组成部分是UML状态图,它代表每个类和引起这些活动状态之间变化的事件(触发)的活跃状态.图11.1显示安全屋安全功能中控制板对象的状态图。

虽然主动状态模型对物体的"生命史"提供了有益的洞察力,但可以指定更多的信息来提供更深入的理解物体的行为.除了指定导致过渡发生的事件外,还可以指定一个守卫和一个动作.护卫是一个布尔条件,必须满足它才能实现过渡.例如,图11.1中从“阅读”状态向“比较”状态过渡的警卫可以通过检查用例来确定:

<details>
<summary>查看本页原文与图示</summary>

![原课件第6页](assets/第11章-需求建模：行为、模式与Web和移动应用/006.png)

### 提取原文

State Diagrams for Analysis Classes:

One component of a behavioral model is a UML state diagram that represents active states for each class and the events (triggers) that cause changes between these active states. Figure 11.1 illustrates a state diagram for the ControlPanel object in the SafeHome security function.

Although the active state model provides useful insight into the “life history” of an object, it is possible to specify additional information to provide more depth in understanding the behavior of an object. In addition to specifying the event that causes the transition to occur, you can specify a guard and an action. A guard is a Boolean condition that must be satisfied in order for the transition to occur. For example, the guard for the transition from the “reading” state to the “comparing” state in Figure 11.1 can be determined by examining the use case:

</details>

## 第7页

一般来说,一个过渡的守护通常取决于一个物体的一个或多个属性的值.换句话说,守护取决于物体的被动状态(物体的属性,值为属性的当前状态).

在图11.1中,当“Password=不正确& numberOuttries< maxTries”事件触发时,状态应该从比较到阅读。这是错误的。

<details>
<summary>查看本页原文与图示</summary>

![原课件第7页](assets/第11章-需求建模：行为、模式与Web和移动应用/007.png)

### 提取原文

In general, the guard for a transition usually depends upon the value of one or more attributes of an object. In other words, the guard depends on the passive state(the current status of an object’s attributes, value of attribute) of the object.

In the figure 11.1, when the event “Password= incorrect &numberOftries < maxTries” is triggered, the state should be from Comparing to Reading. it is a wrong.

</details>

## 第8页

### 图11.1 控制面板类的状态图

状态包括读取（Reading）、比较（Comparing）、锁定（Locked）、选择（Selecting）。按键触发读取，输入密码后进入比较并执行密码验证。密码正确则进入选择状态；密码错误但尝试次数未超限时返回读取；次数超限则锁定，锁定时间到后允许再次输入。激活成功后返回读取。

<details>
<summary>查看本页原文与图示</summary>

![原课件第8页](assets/第11章-需求建模：行为、模式与Web和移动应用/008.png)

### 提取原文

</details>

## 第9页

序列图 :

第二类行为表现,称为时序图,说明事件如何导致从对象到对象的过渡.一旦通过对用例的检查确定了事件,模型设计师就创建了时序图——即作为时间函数,表明事件如何导致从一个物体流向另一个物体。

实质上,时序图是用例的简写版本.它代表了关键类和导致行为从类流向类的事件.

一旦一个完整的时序图被开发出来,导致系统对象之间过渡的所有事件都可以被整理成一组输入事件和输出事件(从一个对象).这种信息有助于为将要建造的系统制定有效的设计。图11.2显示了安全屋安全功能(使用激活系统)的部分序列图

<details>
<summary>查看本页原文与图示</summary>

![原课件第9页](assets/第11章-需求建模：行为、模式与Web和移动应用/009.png)

### 提取原文

Sequence Diagrams:

The second type of behavioral representation, called a sequence diagram,indicates how events cause transitions from object to object. Once events have been identified by examining a use case, the modeler creates a sequence diagram—a representation of how events cause flow from one object to another as a function of time.

In essence, the sequence diagram is a shorthand version of the use case. It represents key classes and the events that cause behavior to flow from class to class.

Once a complete sequence diagram has been developed, all of the events that cause transitions between system objects can be collated into a set of input events and output events (from an object). This information is useful in the creation of an effective design for the system to be built. Figure 11.2 illustrates a partial sequence diagram for the SafeHome security function(use case of activation system)

</details>

## 第10页

### 图11.2 安全功能激活请求的时序图

生命线为房主、控制面板、系统和传感器。房主输入密码，控制面板读取并比较，将查询请求发送给系统；系统返回结果。密码正确后，控制面板进入选择状态并向传感器请求激活，接收激活成功响应。密码错误、超出尝试次数与锁定超时分别对应读取、锁定及重新输入路径。

<details>
<summary>查看本页原文与图示</summary>

![原课件第10页](assets/第11章-需求建模：行为、模式与Web和移动应用/010.png)

### 提取原文

</details>

## 第11页

### 11.4 需求建模模式

软件模式是一种捕捉域知识的机制,在遇到新问题时可以重新应用.在某些情况下,域知识被应用到同一个应用域内的新问题.在其他情况下,一个图案所捕获的域知识可以通过类比应用到一个完全不同的应用域.

在第8章中,我们提出了分析模式的概念,并指出这些模式代表了应用程序域内的一些东西(例如类,一种函数,一种行为),在为一个域内的一个应用程序执行需求建模时可以重新使用.分析模式被存储在一个存储库中,这样软件团队的成员就可以使用搜索设施来查找和再利用它们.一旦选定了适当的图案,便参照图案名称将其整合到需求模型中.

<details>
<summary>查看本页原文与图示</summary>

![原课件第11页](assets/第11章-需求建模：行为、模式与Web和移动应用/011.png)

### 提取原文

11.4 PATTERNS FOR REQUIREMENTS MODELING

Software patterns are a mechanism for capturing domain knowledge in a way that allows it to be reapplied when a new problem is encountered. In some cases, the domain knowledge is applied to a new problem within the same application domain. In other cases, the domain knowledge captured by a pattern can be applied by analogy to a completely different application domain.

In Chapter 8, we introduced the concept of analysis patterns and indicated that these patterns represent something (e.g., a class, a function, a behavior) within the application domain that can be reused when performing requirements modeling for an application within a domain. Analysis patterns are stored in a repository so that members of the software team can use search facilities to find and reuse them. Once an appropriate pattern is selected, it is integrated into the requirements model by reference to the pattern name.

</details>

## 第12页

### 11.4 需求建模模式

### 发现分析模式的场景

团队讨论SafeHome传感器网络的需求建模。Jamie缺少类似系统的开发经验，Ed建议在分析与设计模式仓库中寻找适合当前需求的模式，Doug认为这样可以避免重复发明已有解决方案。团队决定由Ed协助Jamie启动模式检索。

<details>
<summary>查看本页原文与图示</summary>

![原课件第12页](assets/第11章-需求建模：行为、模式与Web和移动应用/012.png)

### 提取原文

11.4 PATTERNS FOR REQUIREMENTS MODELING

</details>

## 第13页

### 11.5 Web与移动应用的需求建模

当需求分析的想法被提出时,Web和移动应用程序的开发者往往持怀疑态度。 “毕竟,”他们认为,“我们的开发过程必须灵活,分析需要时间。 ”这将会让我们在需要设计和建造应用程序时放慢速度。

需求分析的确需要时间,但是解决错误的问题需要更多的时间.每个WebApp和移动开发者的问题都很简单——你确定你理解问题或产品的需求吗?如果答案是明确的是,那么也许可以跳过需求建模,但如果答案是否定的,那么应该执行需求建模.

<details>
<summary>查看本页原文与图示</summary>

![原课件第13页](assets/第11章-需求建模：行为、模式与Web和移动应用/013.png)

### 提取原文

11.5 REQUIREMENTS MODELING FOR WEB AND MOBILE APPS

Developers of Web and mobile applications are often skeptical when the idea of requirements analysis is suggested. “After all,” they argue, “our development process must be agile, and analysis is time consuming. It’ll slow us down just when we need to be designing and building the application.”

Requirements analysis does take time, but solving the wrong problem takes even more time. The question for every WebApp and mobile developer is simple—are you sure you understand the requirements of the problem or product? If the answer is an unequivocal yes, then it may be possible to skip requirements modeling, but if the answer is no, then requirements modeling should be performed.

</details>

## 第14页

### 11.5.1 需要分析到什么程度？（自学）

需求建模对Web和移动应用程序的强调程度取决于以下大小相关因素:

(1)应用增量的大小和复杂性,(2)利益相关方的数量(分析可以帮助识别来自不同来源的相互冲突的需求),(3)应用开发团队的规模,(4)团队成员之前合作的程度(分析可以帮助形成对项目的共同理解),(5)组织的成功程度直接取决于应用的成功程度.

以上各点的反差是,随着项目变小,利益相关方的数量减少,开发团队更加内聚性,应用的批评度降低,采用更轻量级的分析方法是合理的.

<details>
<summary>查看本页原文与图示</summary>

![原课件第14页](assets/第11章-需求建模：行为、模式与Web和移动应用/014.png)

### 提取原文

11.5.1 How Much Analysis Is Enough?(read by yourselves)

The degree to which requirements modeling for Web and mobile apps is emphasized depends on the following size-related factors:

(1) the size and complexity of the application increment, (2) the number of stakeholders (analysis can help to identify conflicting requirements coming from different sources), (3) the size of the app development team, (4) the degree to which members of the team have worked together before (analysis can help develop a common understanding of the project), and (5) the degree to which the organization’s success is directly dependent on the success of the application.

The converse of the preceding points is that as the project becomes smaller, the number of stakeholders fewer, the development team more cohesive, and the application less critical, it is reasonable to apply a more lightweight analysis approach.

</details>

## 第15页

虽然在开始设计前分析问题或产品需求是个好主意,但并非所有分析都必须先于所有设计.事实上,应用程序特定部分的设计只需要分析那些仅影响该部分应用程序的需求.作为SafeHome的一个例子,你可以在没有分析功能需求的电子商务能力的情况下,有效设计整个网站美学(排版,彩色计划等).你只需要分析 这部分问题 与设计工作 与交付增量有关。

### 11.5.2 需求建模的输入（自学）

第5章中讨论的通用软件过程的敏捷版本可以在Web或移动应用被工程化时应用.

<details>
<summary>查看本页原文与图示</summary>

![原课件第15页](assets/第11章-需求建模：行为、模式与Web和移动应用/015.png)

### 提取原文

Although it is a good idea to analyze the problem or product requirements before beginning design, it is not true that all analysis must precede all design. In fact, the design of a specific part of the application only demands an analysis of those requirements that affect only that part of the application. As an example from SafeHome , you could validly design the overall website aesthetics (layouts,color schemes, etc.) without having analyzed the functional requirements for e-commerce capabilities. You only need to analyze that part of the problem that is relevant to the design work for the increment to be delivered.

11.5.2 Requirements Modeling Input(read by yourselves)

An agile version of the generic software process discussed in Chapter 5 can be applied when Web or mobile apps are engineered.

</details>

## 第16页

信息是需求建模的输入,信息是通过通信活动收集的,这些活动确定了利益相关方和用户类别、业务背景、界定的信息和应用目标、一般产品需求和使用设想。

但是,对于网络/移动应用软件来说,这一功能似乎相对明确,并被较详细地描述为用例(第9.2.1节)的一部分.

然而,对用例的重新审查可能会发现缺少、模棱两可或不清楚的信息。

设计过程中自然会出现这种缺失信息的某些方面.例子可包括功能按钮的具体布局、其美学外观和感觉、快照视图的大小、摄像头视图的布置和房屋平面图,甚至诸如最大和最小长度的微调。

<details>
<summary>查看本页原文与图示</summary>

![原课件第16页](assets/第11章-需求建模：行为、模式与Web和移动应用/016.png)

### 提取原文

Information is the input for requirements modeling and Information is gathered by communication activity that identifies stakeholders and user categories, the business context, defined informational and applicative goals, general product requirements, and usage scenarios.

But for web/mobile apps, this function seemed relatively clear and was described in some detail as part of a use case (Section 9.2.1).

However, a reexamination of the use case might uncover information that is missing, ambiguous, or unclear.

Some aspects of this missing information would naturally emerge during the design. Examples might include the specific layout of the function buttons, their aesthetic look and feel, the size of snapshot views, the placement of camera views and the house floor plan, or even minutiae such as the maximum and minimum length of

</details>

## 第17页

密码。其中一些方面是设计决策(如按钮的布局), 另一些是需求(如密码长度),

但一些缺失的信息可能实际上影响总体设计本身,并且更多涉及对需求的实际理解.例如:

问题1:SafeHome摄像头提供何种输出视频分辨率?

问题2:如果在监视相机时遇到警报条件,怎么办?

问题3:系统如何处理可以被遮盖和放大的相机?

问题4:在摄像头视图的同时应当提供哪些信息?(例如位置?时间/日期?上一次访问?)

<details>
<summary>查看本页原文与图示</summary>

![原课件第17页](assets/第11章-需求建模：行为、模式与Web和移动应用/017.png)

### 提取原文

passwords. Some of these aspects are design decisions (such as the layout of the buttons) and others are requirements (such as the length of the passwords) that don’t fundamentally influence early design work.

But some missing information might actually influence the overall design itself and relate more to an actual understanding of the requirements. For example:

Q1: What output video resolution is provided by SafeHome cameras?

Q2: What occurs if an alarm condition is encountered while the camera is being monitored?

Q3: How does the system handle cameras that can be panned and zoomed?

Q4: What information should be provided along with the camera view? (For example, location? time/date? last previous access?)

</details>

## 第18页

### 11.5.3 需求建模的输出

需求分析为代表和评价应用程序内容和功能、用户将遇到的互动模式以及WebApp或移动应用程序所居住的环境和基础设施提供了一个有纪律的机制。

这些特性都可以作为一组模型来表示,可以对需求应用程序进行有条理的分析.虽然具体的模型主要取决于应用的性质,但有五个主要的类模型:

- 内容模型——识别应用程序提供的全部内容.内容包括文本,图形和图像,视频,音频数据.

- 交互模式——描述用户与应用程序互动的方式.

<details>
<summary>查看本页原文与图示</summary>

![原课件第18页](assets/第11章-需求建模：行为、模式与Web和移动应用/018.png)

### 提取原文

11.5.3 Requirements Modeling Output

Requirements analysis provides a disciplined mechanism for representing and evaluating application content and function, the modes of interaction that users will encounter, and the environment and infrastructure in which the WebApp or mobile app resides.

Each of these characteristics can be represented as a set of models that allow application requirements to be analyzed in a structured manner. While the specific models depend largely upon the nature of the application, there are five main classes of models:

Content model —identifies the full spectrum of content to be provided by the application. Content includes text, graphics and images, video, and audio data.

Interaction model —describes the manner in which users interact with the app.

</details>

## 第19页

- 功能模型——定义将应用于操纵内容的操作,并描述其他独立于内容但对于最终用户是必要的处理功能.

- 导航模型——定义应用程序的整体导航策略.

- 配置模式——描述应用所在的环境和基础设施.

您可以使用一种代表方案(通常称为“语言”)开发每个模型,使工程组成员和其他利益相关方之间能够方便地交流和评价其意图和结构。

<details>
<summary>查看本页原文与图示</summary>

![原课件第19页](assets/第11章-需求建模：行为、模式与Web和移动应用/019.png)

### 提取原文

Functional model —defines the operations that will be applied to manipulate content and describes other processing functions that are independent of content but necessary to the end user.

Navigation model —defines the overall navigation strategy for the app.

Configuration model —describes the environment and infrastructure in which the app resides.

You can develop each of these models using a representation scheme (often called a “language”) that allows its intent and structure to be communicated and evaluated easily among members of the engineering team and other stakeholders.

</details>

## 第20页

### 11.5.4 内容模型

内容模型包含一些结构元素,为应用程序提供内容需求的重要视图.这些结构元素包括内容对象——用户可见的实体,这些实体是作为用户通过浏览器或移动设备与应用程序互动而创建或操纵的.

内容对象可以是产品文字描述、描述新闻事件的文章、对检索数据的图形化表述(例如股票价格作为时间的函数)、在体育活动上拍摄的动作照片、用户对讨论论坛的答复、公司标志的动画表述、演讲的短视频或用于收集演示幻灯片的音频覆盖。

<details>
<summary>查看本页原文与图示</summary>

![原课件第20页](assets/第11章-需求建模：行为、模式与Web和移动应用/020.png)

### 提取原文

11.5.4 Content Model

The content model contains structural elements that provide an important view of content requirements for an application.These structural elements encompass content objects —user-visible entities that are created or manipulated as a user interacts with the app through a browser or a mobile device.

A content object might be a textual description of a product, an article describing a news event, a graphical representation of retrieved data (e.g., stock price as a function of time), an action photograph taken at a sporting event, a user’s response on a discussion forum, an animated representation of a corporate logo, a short video of a speech, or an audio overlay for a collection of presentation slides.

</details>

## 第21页

内容对象可能作为单独文件存储,或从数据库中动态获取。它们可能直接嵌入网页,显示在移动设备的屏幕上.换句话说,一个内容对象就是要提交最终用户的任何一致信息项目.

内容对象可以直接从用例中通过对内容直接和间接引用的情景描述进行审查来确定.

例如,在www.safehomeassured.com上建立了支持SafeHome的WebApp.用例,采购选择安全屋构件,描述购买安全屋构件所需的情景,并包含句子:

我将能够获得每个产品构件的描述和定价信息。

<details>
<summary>查看本页原文与图示</summary>

![原课件第21页](assets/第11章-需求建模：行为、模式与Web和移动应用/021.png)

### 提取原文

The content objects might be stored as separate files or obtained dynamically from a database. They might be embedded directly into Web pages, displayed on the screen of a mobile device. In other words, a content object is any item of cohesive information that is to be presented to an end user.

Content objects can be determined directly from use cases by examining the scenario description for direct and indirect references to content.

For example, a WebApp that supports SafeHome is established at www.safehomeassured.com. A use case, Purchasing Select SafeHome Components, describes the scenario required to purchase a SafeHome component and contains the sentence:

I will be able to get descriptive and pricing information for each product component.

</details>

## 第22页

内容模型必须能够描述内容对象构件.在许多情况下,简单的内容对象列表加上对每个对象的简要说明,足以定义必须设计和实施的内容的需求.然而,在某些情况下,内容模型可能得益于内容对象之间的关系和/或WebApp所维持的内容的等级结构的更丰富的分析。

例如,请考虑图11.5所示为www.safehomeassured.com 构件所创建的数据树.该树代表了用于描述构件的层次信息.简单或复合数据项(一个或多个数据值)以未阴影矩形表示.内容对象以阴影矩表示.在图中,说明是:

<details>
<summary>查看本页原文与图示</summary>

![原课件第22页](assets/第11章-需求建模：行为、模式与Web和移动应用/022.png)

### 提取原文

The content model must be capable of describing the content object Component. In many instances, a simple list of content objects, coupled with a brief description of each object, is sufficient to define the requirements for content that must be designed and implemented. However, in some cases, the content model may benefit from a richer analysis that graphically illustrates the relationships among content objects and/or the hierarchy of content maintained by a WebApp.

For example, consider the data tree created for a www.safehomeassured .com component shown in Figure 11.5 .The tree represents a hierarchy of information that is used to describe a component. Simple or composite data items (one or more data values) are represented as unshaded rectangles. Content objects are represented as shaded rectangles. In the figure, description is

</details>

## 第23页

### 图11.5 构件内容的数据树

构件（Component）包含部件编号、部件名称、部件类型、描述和价格。描述可以进一步分为市场描述、照片、技术描述、原理图与视频；价格分为批发价和零售价。该树表示内容对象的层次结构。

<details>
<summary>查看本页原文与图示</summary>

![原课件第23页](assets/第11章-需求建模：行为、模式与Web和移动应用/023.png)

### 提取原文

</details>

## 第24页

由5个内容对象(阴影矩形)定义。在某些情况下,随着数据树的扩展,其中一个或多个对象会进一步细化.

可以为包含多个内容对象和数据项的任何内容创建数据树.开发数据树是为了界定内容对象之间的等级关系,并为审查内容提供一种手段,以便在设计开始前发现遗漏和不一致之处。此外,数据树还作为内容设计的基础.

<details>
<summary>查看本页原文与图示</summary>

![原课件第24页](assets/第11章-需求建模：行为、模式与Web和移动应用/024.png)

### 提取原文

defined by five content objects (the shaded rectangles). In some cases, one or more of these objects would be further refined as the data tree expands.

A data tree can be created for any content that is composed of multiple content objects and data items. The data tree is developed in an effort to define hierarchical relationships among content objects and to provide a means for reviewing content so that omissions and inconsistencies are uncovered before design commences. In addition, the data tree serves as the basis for content design.

</details>

## 第25页

### 11.5.5 Web与移动应用的交互模型

绝大多数的Web和移动应用程序都能够使最终用户与应用程序的功能、内容和行为之间实现“对话”。

这种对话可以使用一个可以由以下一个或多个要素组成的交互模型来描述:(1)使用例,(2)序列图,(3)状态图,和/或(4)用户界面原型.

在许多情况下,一组用例足以在分析级别上描述相互作用(在设计过程中又引入了逐步求精和细节),然而,当相互作用的顺序复杂,涉及多个分析类或许多任务时,有时值得使用更严格的图表形式来描述.

<details>
<summary>查看本页原文与图示</summary>

![原课件第25页](assets/第11章-需求建模：行为、模式与Web和移动应用/025.png)

### 提取原文

11.5.5 Interaction Model for Web and Mobile Apps

The vast majority of Web and mobile apps enable a “conversation” between an end user and application functionality, content, and behavior.

This conversation can be described using an interaction model that can be composed of one or more of the following elements: (1) use cases, (2) sequence diagrams, (3) state diagrams, and/or (4) user interface prototypes.

In many instances, a set of use cases is sufficient to describe the interaction at an analysis level (further refinement and detail is introduced during design).However, when the sequence of interaction is complex and involves multiple analysis classes or many tasks, it is sometimes worthwhile to depict it using a more rigorous diagrammatic form.

</details>

## 第26页

虽然可以认为,创建用户接口原型是一种设计活动,但在创建分析模型期间加以实现是一个好主意.用户接口的实物表现审查得越早,终端用户得到自己想要的东西的可能性就越大.

最好使用这种工具创建接口原型(练习:

找到创建 接口 原型的工具 。该原型应该执行主要的导航链接,并以与其构造方式大致相同的方式代表整个屏幕布局 。

### 11.5.6 功能模型

许多WebApps提供一系列广泛的计算和

<details>
<summary>查看本页原文与图示</summary>

![原课件第26页](assets/第11章-需求建模：行为、模式与Web和移动应用/026.png)

### 提取原文

Although it can be argued that the creation of a user interface prototype is a design activity, it is a good idea to perform it during the creation of the analysis model. The sooner that a physical representation of a user interface can be reviewed, the higher the likelihood that end users will get what they want.

it is best to create the interface prototype using such tools(exercise:

find a tool that creates the interface prototype).The prototype should implement the major navigational links and represent the overall screen layout in much the same way that it will be constructed.

11.5.6 Functional Model

Many WebApps deliver a broad array of computational and

</details>

## 第27页

操纵功能,可以直接与内容相关联(使用或生成),并且往往是用户-WebApp互动的主要目标.

移动应用往往更有针对性,提供一套较为有限的计算和操纵功能.无论功能范围如何,功能需求都应加以分析,并在必要时制作模型。

功能模型涉及两个应用处理元素,每个功能都代表不同级别的程序抽象:(1)应用程序向终端用户交付的用户可观察到的功能,(2)分析类中包含的操作,执行与该类相关的行为.

用户可观测功能包括任何处理

<details>
<summary>查看本页原文与图示</summary>

![原课件第27页](assets/第11章-需求建模：行为、模式与Web和移动应用/027.png)

### 提取原文

manipulative functions that can be associated directly with content (either using it or producing it) and that are often a major goal of user-WebApp interaction.

Mobile apps tend to be more focused and provide a more limited set of computational and manipulative functions. Regardless of the breadth of functionality, functional requirements should be analyzed, and when necessary, modeled.

The functional model addresses two app processing elements, each representing a different level of procedural abstraction: (1) user observable functionality that is delivered by the app to end users, and (2) the operations contained within analysis classes that implement behaviors associated with the class.

User-observable functionality encompasses any processing

</details>

## 第28页

由用户直接启动的函数。例如,金融移动应用软件可能执行各种财务功能(例如,计算抵押付款).这些功能实际上可能使用操作在分析类内部执行,但从最终用户的角度来看,功能(更正确,函数提供的数据)是可见的结果.

在较低层次的程序抽象化中,要求模型描述了分析类操作要完成的处理.这些操作操纵着类 属性,并且作为类互相配合以完成一些必要的行为参与其中.

无论程序抽象的级别如何,都可以使用UML活动(Swimlane)图来表示处理细节.

<details>
<summary>查看本页原文与图示</summary>

![原课件第28页](assets/第11章-需求建模：行为、模式与Web和移动应用/028.png)

### 提取原文

functions that are initiated directly by the user. For example, a financial mobile app might implement a variety of financial functions (e.g., computation of mortgage payment).These functions may actually be implemented using operations within analysis classes, but from the point of view of the end user, the function (more correctly, the data provided by the function) is the visible outcome.

At a lower level of procedural abstraction, the requirements model describes the processing to be performed by analysis class operations. These operations manipulate class attributes and are involved as classes collaborate with one another to accomplish some required behavior.

Regardless of the level of procedural abstraction, the UML activity(Swimlane ) diagram can be used to represent processing details.

</details>

## 第29页

### 11.5.7 Web应用的配置模型

在某些情况下,配置模型只不过是服务器侧和客户端属性的列表.然而,对于更复杂的应用来说,各种配置的复杂性(例如,在多个服务器之间分配负载,caching 体系结构,remote数据库,为各种对象服务的多个服务器)可能会对分析和设计产生影响.

UML部署图可用于必须考虑复杂配置体系结构的情况.

### 11.5.8 导航建模

在大多数居住在智能手机平台上的移动应用程序中,导航一般都受到相对简单的按钮列表和基于图标的菜单的限制.此外,导航深度(即:

<details>
<summary>查看本页原文与图示</summary>

![原课件第29页](assets/第11章-需求建模：行为、模式与Web和移动应用/029.png)

### 提取原文

11.5.7 Configuration Models for WebApps

In some cases, the configuration model is nothing more than a list of server-side and client-side attributes. However, for more complex apps, a variety of configuration complexities (e.g., distributing load among multiple servers, caching architectures,remote databases, multiple servers serving various objects) may have an impact on analysis and design.

The UML deployment diagram can be used in situations in which complex configuration architectures must be considered.

11.5.8 Navigation Modeling

In most mobile applications that reside on smartphone platforms, navigation is generally constrained to relatively simple button lists and icon-based menus. In addition, the depth of navigation (i.e., the

</details>

## 第30页

### 配置与部署示例

客户端PC运行浏览器，通过HTTP和交换机访问Linux上的Web应用服务器。应用服务器包含成绩管理应用（GradeMIS）和数据访问构件（DataAccess），通过TCP/IP与Linux上的Oracle数据库服务器通信；数据库节点部署成绩数据库（GradesDB）。

<details>
<summary>查看本页原文与图示</summary>

![原课件第30页](assets/第11章-需求建模：行为、模式与Web和移动应用/030.png)

### 提取原文

</details>

## 第31页

进入超媒体等级的级别数量)相对比较浅.由于这些原因,导航模型制作相对简单.

对于WebApps和越来越多的基于平板电脑的移动应用程序,导航建模更为复杂,并经常考虑每个用户类别将如何从一个WebApp元素(如内容对象)导航到另一个.导航力学的定义是设计的一部分.在目前阶段,你应该专注于总体导航需求.应考虑以下问题:

- 某些要素是否比其他要素更容易达到(需要较少的导航步骤)?发言的优先顺序是什么?

- 是否应强调某些要素,以迫使用户朝其方向航行?

<details>
<summary>查看本页原文与图示</summary>

![原课件第31页](assets/第11章-需求建模：行为、模式与Web和移动应用/031.png)

### 提取原文

number of levels into the hypermedia hierarchy) is relatively shallow. For these reasons, navigation modeling is relatively simple.

For WebApps and an increasing number of tablet-based mobile applications, navigation modeling is more complex and often considers how each user category will navigate from one WebApp element (e.g., content object) to another. The mechanics of navigation are defined as part of design. At this stage, you should focus on overall navigation requirements. The following questions should be considered:

Should certain elements be easier to reach (require fewer navigation steps) than others? What is the priority for presentation?

Should certain elements be emphasized to force users to navigate in their direction?

</details>

## 第32页

- 导航错误应如何处理?

- 是否应当优先考虑对相关元素组的导航,而不是对某一特定元素的导航?

- 应当通过链接、搜索访问或通过其他手段实现导航吗?

- 是否应根据以往导航行动的背景向用户介绍某些要素?

- 是否应当为用户保留导航日志?

- 用户互动中的每一点是否都提供完整的导航地图或菜单(而不是单一的 "回路 " 链接或定向指针)?

- 导航设计应该由最通常预期的用户行为驱动,还是由所定义的WebApp元素的感知重要性驱动?

<details>
<summary>查看本页原文与图示</summary>

![原课件第32页](assets/第11章-需求建模：行为、模式与Web和移动应用/032.png)

### 提取原文

How should navigation errors be handled?

Should navigation to related groups of elements be given priority over navigation to a specific element?

Should navigation be accomplished via links, via search-based access, or by some other means?

Should certain elements be presented to users based on the context of previous navigation actions?

Should a navigation log be maintained for users?

Should a full navigation map or menu (as opposed to a single “back” link or directed pointer) be available at every point in a user’s interaction?

Should navigation design be driven by the most commonly expected user behaviors or by the perceived importance of the defined WebApp elements?

</details>

## 第33页

- 一个用户能否通过WebApp“储存”他先前的导航,以加速今后的使用?

- 应当为哪个用户类别设计最佳导航?

- 如何处理WebApp外部链接?

正在重叠现有的浏览器窗口吗 ?作为新浏览器窗口?作为单独的框架?

作为导航分析的一部分,应当提出和回答这些和其他许多问题。你和其他利益相关方也必须确定导航的总体要求。例如,是否提供“站点地图”,让用户了解整个WebApp结构的概况?用户能否进行“导游”以突出现有最重要的要素(内容对象和功能)?

<details>
<summary>查看本页原文与图示</summary>

![原课件第33页](assets/第11章-需求建模：行为、模式与Web和移动应用/033.png)

### 提取原文

Can a user “store” his previous navigation through the WebApp to expedite future usage?

For which user category should optimal navigation be designed?

How should links external to the WebApp be handled?

Overlaying the existing browser window? As a new browser window? As a separate frame?

These and many other questions should be asked and answered as part of navigation analysis.You and other stakeholders must also determine overall requirements for navigation. For example, will a “site map” be provided to give users an overview of the entire WebApp structure? Can a user take a “guided tour” that will highlight the most important elements (content objects and functions) that are available?

</details>

## 第34页

### 11.6 小结

需求分析期间的行为模型描绘了软件的动态行为.行为模型利用基于情景或类元素的输入来代表分析类的状态和整个系统.为此,确定了各州,界定了导致一个类(或系统)从一个州向另一个州过渡的事件,并确定了随着过渡完成而发生的行动。

状态图和时序图是用于行为模型的标记.

用于移动应用程序和WebApps的需求建模可以使用大部分,如果不是全部,讨论过的模型元素.然而,这些要素被应用在一套专门模型中,这些模型涉及内容,交互,功能,导航,以及移动app或WebApp所居住的配置.

<details>
<summary>查看本页原文与图示</summary>

![原课件第34页](assets/第11章-需求建模：行为、模式与Web和移动应用/034.png)

### 提取原文

11.6 SUMMARY

Behavioral modeling during requirements analysis depicts dynamic behavior of the software. The behavioral model uses input from scenario-based or classbased elements to represent the states of analysis classes and the system as a whole. To accomplish this, states are identified, the events that cause a class (or the system) to make a transition from one state to another are defined, and the actions that occur as transition is accomplished are also identified.

State diagrams and sequence diagrams are the notation used for behavioral modeling.

Requirements modeling for mobile applications and WebApps can use most, if not all, of the modeling elements discussed. However, these elements are applied within a set of specialized models that address content, interaction,function, navigation, and the configuration in which the mobile app or WebApp resides.

</details>
