# Analysis of Digital Accessibility in E-Learning Using the Concepts of Psychological Field and Affordances

> **Translation & Attribution Notice:** This is an English translation of the Russian-language research article *«Анализ цифровой доступности электронного обучения с использованием концепций психологического поля и аффордансов»* by **Yekaterina A. Kosova** (*Е.А. Косова*), originally published in *Open Education* (*Открытое образование*), Vol. 30, No. 4, 2026, pp. 52–69, DOI: [10.21686/1818-4243-2026-5-52-69](http://dx.doi.org/10.21686/1818-4243-2026-5-52-69), UDC 37.018.43:004.5.
>
> **License:** Original work licensed under [Creative Commons Attribution 4.0 International (CC BY 4.0)](https://creativecommons.org/licenses/by/4.0/). This translation is distributed under the same CC BY 4.0 license with full attribution to the original author and publisher.
>
> **Accompanying Dataset:** Kosova Y. (2026). *WCAG 2.2 E-Learning Affordance Dataset: Classification and Psychological Field Structures*. Figshare. DOI: [10.6084/m9.figshare.32745591](https://doi.org/10.6084/m9.figshare.32745591).

---

**Author:** Yekaterina A. Kosova  
**Affiliation:** Institute of Physics and Technology, V.I. Vernadsky Crimean Federal University, Simferopol, Russia  
**Journal:** *Open Education* (*Открытое образование*), Vol. 30, No. 4, 2026, pp. 52–69  
**Section:** New Technologies  

---

## Abstract

**Purpose of the study:** Development of a pedagogically oriented tool for assessing the accessibility of electronic educational resources based on the analysis of testable WCAG 2.2 criteria using the concepts of psychological field and affordances.

The Web Content Accessibility Guidelines (WCAG) are formulated in technical language and do not account for the specifics of the educational context, which makes them difficult to apply in pedagogical practice. Bridging this gap requires translating WCAG 2.2 requirements into psychological and pedagogical categories. The theoretical foundation for such an adaptation is provided by K. Lewin's psychological field theory and J. Gibson's theory of affordances. Their combined application to accessibility analysis opens up possibilities for modeling learner behavior in a digital educational environment and for developing tools that allow moving from the mere identification of violations to their psychological and pedagogical understanding and remediation.

**Materials and methods:** The study was conducted in May–July 2026 and comprised the following stages: examination of the theoretical framework and selection of methodological instruments; systematization of affordances according to testable WCAG 2.2 criteria; and development of a web-based tool to optimize accessibility verification of electronic educational resources. Microsoft Excel was used for systematization and statistical data analysis, Google Draw for visualizing the structure of the psychological field, and Google Forms, Google Sheets, and Google Apps Script for building the supporting online tool. The web tool was tested manually across a range of verification scenarios.

**Results:** For the first time, e-learning affordances are proposed to be viewed as elements of the psychological field that either facilitate or impede progress toward an educational goal. All affordances were systematized into three types, each comprising four classes: *actual affordances* (perceivable, operable, understandable, robust); *defective affordances* (hidden, false, unsuccessful, phantom); and *proxy affordances* (addition of alternatives, correction of programmatic semantics, revision of educational content, correction of visual layout). Thirty-eight affordance groups were identified, describing learner behavior in a digital educational environment both under WCAG 2.2 violations and after their remediation. Structural variants of the psychological field were examined for all affordance types. An online tool was developed to recognize accessibility violations and generate structured reports with remediation recommendations.

**Conclusion:** A methodological approach to analyzing digital accessibility in e-learning is proposed, integrating psychological field theory, the concept of affordances, and WCAG 2.2 provisions. The developed affordance classification covers the full cycle from design to remediation of accessibility violations. The online tool simplifies violation recognition and analysis, enabling a transition from technical requirements to pedagogically grounded solutions. Research prospects include extending the approach to other accessibility standards, developing training modules for specialists, and designing expert systems to automate digital accessibility assessments.

**Keywords:** affordances, psychological field, digital accessibility, digital educational environment, e-learning, WCAG 2.2.

---

## Introduction

Amid the digital transformation of education, e-learning has become the core platform for delivering educational processes. E-learning refers to the use of digital solutions to organize and enhance educational activities [1, 2], where information and communication technologies mediate interactions between participants in the educational process and learning content or services in synchronous or asynchronous modes [3–6]. At the same time, the effectiveness of such learning directly depends on how well the digital educational environment accommodates the diversity of learner needs. In this context, a key characteristic of the environment is *digital accessibility*—the property of digital technologies to ensure equal opportunities for all users, taking into account their individual characteristics, needs, and preferences [7].

A decisive role in ensuring digital accessibility is played by the flexibility of the educational environment, which enables adapting how learning content is presented, how electronic educational resources are controlled, and how learners are supported. Although digital accessibility has traditionally focused primarily on meeting the needs of people with disabilities [8–11], contemporary interpretations increasingly shift toward universal design aimed at delivering educational benefits to every learner [5].

When analyzing the accessibility of web resources, the universally recognized benchmark is the Web Content Accessibility Guidelines (WCAG) [12–14], which provide structured lists of criteria for evaluating whether web resources are perceivable, operable, understandable, and robust. However, WCAG standards are written in technical language intended for web developers and do not account for the specifics of the educational context, making them difficult to apply for pedagogical purposes. Bridging this gap requires translating WCAG requirements into psychological and pedagogical categories so that the design, analysis, and remediation of digital educational environments become pedagogically grounded and understandable for all participants in the educational process. The theoretical foundation for this adaptation can be K. Lewin's psychological field theory, which describes the dynamics of forces governing a subject's behavior in an environment [15], together with J. Gibson's theory of affordances, which examines the action possibilities an environment offers to a subject [16]. Combining these concepts for accessibility analysis opens prospects for modeling learner behavior in a digital educational environment and developing tools that move from simply noting violations to understanding and overcoming them psychologically and pedagogically.

**The purpose of this study** is to develop a pedagogically oriented tool for assessing the accessibility of electronic educational resources based on an analysis of testable WCAG 2.2 criteria [14] using the concepts of psychological field and affordances.

To achieve this goal, the following research objectives were addressed:
1. Determine how the concepts of psychological field and affordances can be used to describe mechanisms for ensuring digital accessibility within the context of WCAG 2.2 requirements.
2. Determine how a learner's psychological field is structured when testable WCAG 2.2 criteria are violated and how it transforms once accessibility errors are corrected.
3. Classify affordances in accordance with testable WCAG 2.2 criteria and various elements of the learner's psychological field, and justify the advantages of this grouping for designing accessible e-learning.
4. Based on the affordance classification, develop a checklist and an online tool to optimize accessibility evaluation of electronic educational resources.
5. Characterize prospects for applying a methodological approach combining psychological field theory, affordance theory, and WCAG 2.2 provisions in research and practical work on digital educational environment accessibility.

---

## Theoretical Framework

According to K. Lewin's theory [15], a learner's behavior is determined by the characteristics of their personality and the psychological field in which that person is situated. The psychological field is structured by objects *O* and goals *G* that attract or repel the subject *P* (possessing positive or negative valence for the subject), as well as barriers *B* that restrict freedom of action and decision-making. When a barrier is present, the learner's educational need either goes unsatisfied or provokes substitute actions that are not always appropriate to the situation. Applied to learning accessibility, this means that the educational environment forms a field of forces *f(P→G)* directed from the subject toward the learning goal, whereas accessibility violations create barriers whose negative valence repels the learner from the goal and forces them to leave the psychological field—that is, to discontinue learning [15].

A digital educational environment offers the learner *affordances*—possibilities for action that exist in the relationship between an object and the learner and determine how the object can be used by the learner to achieve educational goals [17]. Affordances can be *actual* (enabling satisfaction of the learner's educational need without substitute actions) or *defective* (failing to support successful perception and execution of an action possibility due to flawed design decisions) [18]. Four classes of defective affordances in a digital educational environment are distinguished:
- **Hidden affordances** — exist, but lack perceptual information about them [19];
- **False affordances** — do not exist, despite the presence of perceptual information suggesting they do [19];
- **Phantom affordances** — are perceived erroneously due to a mismatch between familiar perceptual cues and their meaning in a context that is new to the learner [20];
- **Unsuccessful affordances** — restrict perception and execution of action possibilities due to design errors [21].

To remediate defective affordances, *proxy affordances* are used—action possibilities offered to the learner as a functionally equivalent replacement for defective affordances, preserving the same end goal while providing an alternative form accessible to the learner [18]. In K. Lewin's field-theory terms, a defective affordance is a barrier in the learner's psychological field impeding attainment of the educational goal, whereas a proxy affordance is a means of removing the barrier and keeping the resultant psychological force vector directed toward the learning goal.

Systematic identification of defective affordances in a digital educational environment is equivalent to detecting digital accessibility violations against standardized lists of testable criteria. Such lists are codified in established accessibility standards—specifically the WCAG guidelines [12–14]. The current version, WCAG 2.2 [14], comprises four main principles specified through 13 guidelines covering 87 testable success criteria. Each criterion is formulated as a dichotomous statement (pass or fail), allowing the full set of WCAG 2.2 criteria to serve as a digital accessibility checklist. Compliance with WCAG 2.2 supports creating universally accessible electronic educational resources that account for the characteristics and limitations of every learner.

We argue that integrating psychological field theory, the concept of affordances, and WCAG 2.2 provisions optimizes the evaluation and remediation of digital educational environments by providing a theoretically sound, cognitively transparent methodological framework suitable for practical use by educational content authors, e-learning developers, and digital accessibility experts.

---

## Materials and Methods

The study was conducted from May to July 2026 and comprised the following stages: studying the theoretical framework and selecting methodological instruments; systematizing affordances in accordance with testable WCAG 2.2 criteria and possible structural variants of the learner's psychological field; and developing a web-based tool to optimize accessibility evaluation of electronic educational resources based on the resulting systematization.

The methodological instruments selected were K. Lewin's psychological field theory [15], J. Gibson's affordance theory [16], and WCAG 2.2 [14].

The affordance systematization process involved:
1. Sequential analysis of testable WCAG 2.2 criteria;
2. Formulating actual, defective, and proxy affordances for all 87 testable criteria;
3. Assigning affordances to classes;
4. Constructing psychological field schemas of the learner under digital accessibility violations (defective affordances) and after their correction (actual affordances restored via proxy affordances);
5. Grouping affordances based on similarities in (a) content categories to which the criterion applies, (b) barriers arising in the learner's psychological field, and (c) remediation methods;
6. Compiling and publishing an open dataset containing the results of WCAG 2.2 affordance systematization.

The dataset [22] is organized across two sheets:
- **Sheet 1 ("Affordances")** contains the names of actual, defective, and proxy affordances for all WCAG 2.2 provisions—4 main principles, 13 guidelines, and 87 testable criteria (yielding 95 defective affordance entries).
- **Sheet 2 ("Psychological Field")** includes the following columns: WCAG 2.2 guideline and testable criteria; group and class names of actual, defective, and proxy affordances; description of the learner's psychological field structure when a defective affordance is present (barrier characteristics, effect on the force vector, emerging tension, and substitute actions); and description of the psychological field structure after removing the defective affordance and replacing it with a proxy affordance (changes leading to barrier elimination and restored movement toward the goal).

Microsoft Excel (Microsoft, Redmond, Washington, USA) was used for affordance systematization and descriptive statistical analysis; Google Draw (Google LLC, Mountain View, California, USA) was used to visualize the learner's psychological field structure.

The online tool for optimizing accessibility checks of electronic educational resources [23] was built using Google products (Google LLC, Mountain View, California, USA): Google Forms for user form design and data entry, Google Sheets for checklist and recommendation tables, and Google Apps Script for automated data processing. The DeepSeek chatbot (Liang Wenfeng, Hangzhou, Zhejiang, China) was used as an auxiliary tool for script writing. The online tool was tested manually across diverse evaluation scenarios: selecting single violations, selecting multiple violations across different classes, and selecting the complete list of violations.

---

## Results

### 1. Systematization of Affordances Based on WCAG 2.2 and Psychological Field Theory

The learner's psychological field is structured by digital educational content, the learning goal, and affordances that facilitate or impede learning actions—that is, achieving the learning goal. In an ideal psychological field, all affordances are actual (perceivable and actionable), meaning the force vector directed toward the learning goal encounters no obstacles restricting learning accessibility.

From a WCAG 2.2 perspective, this means all testable criteria are met, and their corresponding affordances form a system ensuring that electronic educational content is perceivable, operable, understandable, and robust. **Figure 1** illustrates the systematization of actual e-learning affordances across WCAG 2.2 main principles and guidelines.

[![Figure 1. Systematization of actual e-learning affordances: the four WCAG 2.2 main principles (Perceivable, Operable, Understandable, Robust) connected to the 13 guidelines and their actual affordances](../docs/assets/figures/figure-1.svg)](../docs/assets/figures/figure-1.svg)

*Figure 1. Systematization of actual e-learning affordances according to WCAG 2.2 main (central blocks) and guiding (peripheral blocks) principles.*

Each actual affordance corresponding to a WCAG 2.2 guideline is further specified through one or more criterion-level actual affordances. For example, the actual affordance *"ability/opportunity to operate all interface elements using a keyboard"* (Guideline **2.1 Keyboard Accessible**) implies the presence in the learner's psychological field of the following criterion-level actual affordances:
- *"ability/opportunity to operate all functions using a keyboard alone"* (criteria **2.1.1 Keyboard** and **2.1.3 Keyboard (No Exception)**);
- *"ability/opportunity to move freely through the interface via keyboard without getting trapped on individual elements"* (criterion **2.1.2 No Keyboard Trap**);
- *"ability/opportunity to use familiar keyboard shortcuts for navigation and control"* (criterion **2.1.4 Character Key Shortcuts**).

The complete list of actual e-learning affordances formulated from WCAG 2.2 is provided in the open dataset [22] (and in `data/affordances-en.csv`). Each affordance is assigned to one of four classes—**Perceivable**, **Operable**, **Understandable**, or **Robust**—matching the four main principles of WCAG 2.2.

When accessibility is violated, the learner's psychological field always contains at least one *defective affordance*—an obstacle to reaching the goal caused by design flaws in the electronic educational resource. The defective affordance and its corresponding barrier carry negative valence, prompting the learner to abandon the learning goal. Defective affordances were systematized analogously to actual affordances: every testable WCAG 2.2 criterion was mapped to at least one defective affordance defining a barrier in the learner's psychological field. For instance, violating **1.2.2 Captions (Prerecorded)** creates the barrier *"absence of synchronized captions for audio content"* (a **hidden affordance** for learners with hearing impairments). Meanwhile, violating **1.1.1 Non-text Content** can trigger two distinct barriers for visually impaired learners: *"absence of text alternatives for static non-text content"* (**hidden affordance**) and *"presence of a misleading text alternative for decorative non-text content"* (**false affordance**). Overall, systematization yielded **95 defective affordances** across the **87 testable WCAG 2.2 criteria**, each assigned to one of four classes: **hidden**, **false**, **phantom**, or **unsuccessful**.

Fixing an accessibility error entails introducing a *proxy affordance* into the learner's psychological field—an action possibility enabling situation-appropriate execution. A proxy affordance eliminates and replaces the defective affordance, restoring the goal's positive valence and redirecting the psychological force vector back toward it. For example, the unsuccessful affordance *"controls for moving/blinking content are missing"* (violation of **2.2.2 Pause, Stop, Hide**) is remediated by adding interactive controls to adjust or stop animation; the hidden affordance *"content is indistinguishable due to insufficient contrast with the background"* (violation of **1.4.3 Contrast (Minimum)**) is resolved by ensuring a text-to-background contrast ratio of at least 4.5:1.

Proxy affordances fall into four classes:
1. **Addition of alternatives** — providing multiple formats for presenting content and performing learning actions;
2. **Revision of educational content** — correcting text content, instructions, labels, and multimedia/animation/timing controls;
3. **Correction of programmatic semantics** — fixing markup for headings, lists, forms, language attributes, and element roles;
4. **Correction of visual layout** — ensuring responsive layout, focus visibility, and flexible content presentation.

Proxy affordances were formulated sequentially for all 95 defective affordances and published in open access [22].

Further systematization involved grouping affordances based on an analysis of defective affordances, examining the nature and consequences of each accessibility barrier. For each defective affordance, two verbal psychological field schemas were constructed—one with the barrier present and one after remediation. The barrier schema specifies the violation source and learner response, including substitute actions attempted to overcome the barrier; the post-remediation schema specifies the proxy affordances applied.

Defective affordances sharing similar or identical psychological field schemas, violation sources, substitute actions, actual affordances, and proxy affordances were consolidated into groups. For example, one group combined the unsuccessful affordances *"unable to mute or adjust audio playback"* (**1.4.2 Audio Control**) and *"unable to mute or adjust background audio"* (**1.4.7 Low or No Background Audio**). For both defects, the actual affordance is the ability to perceive audio content without noise interference; the source is uncontrollable audio unrelated to the learning task; substitute actions include trying to bypass, stop, or ignore the audio; and the proxy affordance is providing interface controls to mute or adjust volume.

In total, **38 affordance groups** were formed, describing learner behavior in a digital educational environment under WCAG 2.2 violations and after remediation [22]. The complete list appears in **Appendix A** (`source/appendix-a-en.md`).

Distribution of the 38 groups across classes:
- **Actual affordances:** Perceivable — 15 groups (39.5%); Operable — 13 groups (34.2%); Understandable — 8 groups (21.1%); Robust — 2 groups (5.3%).
- **Defective affordances:** Unsuccessful — 17 groups (45%); Hidden — 10 groups (26%); False — 8 groups (21%); Phantom — 3 groups (8%).
- **Proxy affordances:** Correction of programmatic semantics — 13 groups (34.2%); Addition of alternatives — 11 groups (28.9%); Revision of educational content — 11 groups (28.9%); Correction of visual layout — 3 groups (7.9%).

The high proportion of proxy affordances involving educational content revision and programmatic semantics indicates that most accessibility violations can be resolved without redesigning visual structure or styling—instead focusing on revising published materials (author responsibility) and programmatic interface attributes (web developer responsibility).

Of the 38 groups per type, 13 groups (34.2%) cover a single testable criterion, while 25 groups (65.8%) combine two to seven criteria. The predominance of multi-criterion groups shows that accessibility violations recorded across different WCAG 2.2 criteria often stem from similar design mistakes and share remediation strategies.

As shown in **Figure 2**, the WCAG 2.2 checklist is primarily geared toward identifying **unsuccessful affordances** (60.9% of all testable criteria), followed by **hidden** (29.9%), **false** (12.6%), and only rarely **phantom** (5.7%). Seventy-nine testable criteria (90.8%) mapped to a single defective affordance class, while eight criteria (9.2%) belonged simultaneously to two classes: hidden and false (5 criteria; 5.7%) and false and unsuccessful (3 criteria; 3.4%). Phantom affordances did not overlap with other classes.

[![Figure 2. Stacked bar chart of the number of WCAG 2.2 testable criteria per guideline in each defective affordance class; the values are listed in the table below](../docs/assets/figures/figure-2.svg)](../docs/assets/figures/figure-2.svg)

*Figure 2. Distribution of WCAG 2.2 guidelines and testable criteria by defective affordance class. Redrawn in English from the dataset; the values match the [original Russian figure](../docs/assets/figures/figure-2-original-ru.png).*

<details markdown="1">
<summary>Values for Figure 2</summary>

| WCAG 2.2 guideline | Hidden | False | Phantom | Unsuccessful | Total |
|:--|--:|--:|--:|--:|--:|
| 1.1 Text Alternatives | 1 | 1 | 0 | 0 | 2 |
| 1.2 Time-based Media | 9 | 0 | 0 | 0 | 9 |
| 1.3 Adaptable | 1 | 1 | 0 | 5 | 7 |
| 1.4 Distinguishable | 6 | 1 | 0 | 7 | 14 |
| 2.1 Keyboard Accessible | 0 | 0 | 1 | 3 | 4 |
| 2.2 Enough Time | 0 | 1 | 0 | 6 | 7 |
| 2.3 Seizures and Physical Reactions | 0 | 0 | 0 | 3 | 3 |
| 2.4 Navigable | 6 | 2 | 0 | 7 | 15 |
| 2.5 Input Modalities | 0 | 0 | 1 | 7 | 8 |
| 3.1 Readable | 0 | 0 | 0 | 6 | 6 |
| 3.2 Predictable | 0 | 0 | 3 | 3 | 6 |
| 3.3 Input Assistance | 0 | 4 | 0 | 6 | 10 |
| 4.1 Compatible | 3 | 1 | 0 | 0 | 4 |

</details>


---

### 2. Structure of the Learner's Psychological Field

Variants of the learner's psychological field structure in the presence of actual, defective, and proxy affordances are depicted in **Figure 3**.

[![Figure 3. Variants of the learner's psychological field: (a) ideal, (b) defective, (c) corrected using proxy affordances](../docs/assets/figures/figure-3.svg)](../docs/assets/figures/figure-3.svg)

*Figure 3. Variants of the structure of the learner's psychological field: (a) ideal, (b) defective, and (c) corrected using proxy affordances.*

An individual's psychological field in e-learning admits three basic structural variants:
- **(a) Ideal field:** All affordances are actual (perceivable and actionable); the force vector *f(P→G)* is uninterrupted, and the educational goal is reached.
- **(b) Defective field:** Defective affordances are present; certain action possibilities are difficult or impossible to execute, interrupting the force vector before the goal is reached.
- **(c) Corrected field:** Defective affordances are replaced by proxy affordances; the force vector is restored, and the goal becomes reachable without obstacles.

Depending on which defective affordance class is present, four primary defective field structures arise:

#### 2.1. Psychological Field Containing a Hidden Affordance
*Class: "Hidden affordances" — 10 groups across 6 WCAG 2.2 guidelines covering 26 testable criteria.*

- **With defect:** Subject *P* receives no information about object *O* due to missing perceptual cues—an action possibility exists, but no perceptual information signals it. The hidden affordance renders the object inaccessible, interrupting vector *f(P→G)*. The learner becomes inactive or performs unproductive substitute actions: guessing, erroneous operations, recognition attempts, skipping, or workarounds. Receiving no adequate feedback, the learner exits the educational situation and stops learning.
- **After remediation:** The informational deficit is removed via proxy affordances that make the object "visible": adding text/visual/auditory alternatives, improving hyperlink clarity and contrast, ensuring assistive technology compatibility, and ensuring keyboard focus visibility. Object *O* becomes perceivable and controllable, the hidden affordance disappears, and movement toward goal *G* becomes linear and continuous.
- **Example:** A blind student takes an online programming course where code snippets are embedded in text lectures exclusively as images (violating **1.1.1 Non-text Content**). A screen reader reads the lecture text, but the code images remain inaccessible—creating a hidden affordance. Unable to guess the code or find text equivalents elsewhere, the student grows frustrated and exits the course. Replacing the images with screen-reader-accessible, semantically marked-up code blocks restores positive valence, giving the student full equal access.

#### 2.2. Psychological Field Containing a False Affordance
*Class: "False affordances" — 8 groups across 7 WCAG 2.2 guidelines covering 11 testable criteria.*

- **With defect:** Object *O* emits misleading stimuli triggering incorrect or unnecessary responses from subject *P*—no goal-directed action possibility exists despite perceptual cues suggesting one. The false affordance directs the learner toward an impossible action or inappropriate substitute actions (erroneous operations, backtracking, repeated attempts, premature termination, workarounds, guessing). Force vector *f(P→G)* is interrupted or deflected away from the goal, prompting exit from the learning situation.
- **After remediation:** Misleading stimuli are removed or corrected via proxy affordances: adding text cues alongside color indicators, fixing semantic markup and reading order, and revising link/button/status text. The false affordance disappears, and the force vector maintains its direction toward the educational goal.
- **Example:** A digital marketing student sees a hyperlink labeled *"Download content-plan template"*, but clicking it opens a feedback form (violating **2.4.4 Link Purpose (In Context)**). After repeated clicks, backtracking, and searching the platform, tension grows and the student abandons the module. Changing the link text to *"Request content-plan template"* aligns expectation with outcome and restores progress toward the goal.

#### 2.3. Psychological Field Containing an Unsuccessful Affordance
*Class: "Unsuccessful affordances" — 17 groups across 10 WCAG 2.2 guidelines covering 53 testable criteria.*

- **With defect:** Design errors create an unsuccessful affordance that impedes proper interaction with object *O* and breaks its functionality. Causes include programmatic markup errors, improper content behavior, missing keyboard focus, broken navigation, time limits, motor-inaccessible targets, or missing language declarations. Force vector *f(P→G)* is interrupted, and substitute actions follow (backtracking, repeated attempts, workarounds, stop attempts, zooming, guessing, rushing, chaotic or overly cautious actions, skipping).
- **After remediation:** Missing or broken functionality is restored via proxy affordances: adding multi-modal interaction/input/authentication alternatives, fixing programmatic semantics (structure, orientation, navigation, focus, language), correcting visual layout (reflow, focus visibility), and revising educational content (audio/time/animation controls, explanations, instructions). The psychological field becomes organized and goal-directed.
- **Example:** A foreign-language student completes an interactive listening exercise where background music plays automatically and cannot be muted or paused (violating **1.4.2 Audio Control**). The background noise forms a barrier in front of the speaker's voice, causing distraction, rising tension, and lower accuracy. Adding a clearly visible control to mute or adjust background audio independently removes the barrier and restores positive valence.

#### 2.4. Psychological Field Containing a Phantom Affordance
*Class: "Phantom affordances" — 3 groups across 3 WCAG 2.2 guidelines covering 5 testable criteria.*

- **With defect:** An action possibility generated by object *O* is misperceived due to a mismatch between familiar perceptual cues and their actual meaning in a new context *P*—arising from a conflict between user expectations and actual outcomes (e.g., unfamiliar keyboard shortcuts, mismatch between visible label and programmatic role, or unexpected context changes on interaction). Force vector *f(P→G)* deflects or breaks, triggering substitute actions (workarounds, guessing, backtracking, repeated attempts).
- **After remediation:** Modifying page controls and correcting programmatic markup aligns object behavior with user expectations (via alternative control options, aligning visible labels with programmatic names, and restricting context changes to explicit user requests). The phantom affordance disappears and cognitive stability is restored.
- **Example:** A student with motor impairments who relies on keyboard shortcuts starts an online statistics course where standard shortcuts have been reassigned without remapping options (violating **2.1.4 Character Key Shortcuts**). Pressing `Alt+←` to return to the previous page unexpectedly opens a sidebar menu, causing disorientation and lost confidence. Allowing shortcut remapping and avoiding overrides of standard combinations eliminates the barrier.

#### 2.5. Lost and Redundant Affordances & Combinatorial Complexity
Two additional variants of a degraded psychological field exist outside the four defective classes:
- **Lost affordances** (*потерянные*): Intended by the developer conceptually, but never physically implemented (e.g., a missing "Next lesson" button). Because the action possibility does not physically exist in the environment, it is not classified as defective.
- **Redundant affordances** (*избыточные*): More actual affordances for the same action than necessary (e.g., three identical links to launch the same video lecture scattered across one page), overloading the interface and causing unnecessary link-scanning actions.

Because a defective psychological field may contain anywhere from 1 to 95 defective affordances—each either present or absent—the total number of possible defective field configurations (excluding the zero-defect case) is $2^{95} - 1 \approx 4 \times 10^{28}$ (forty octillion), illustrating the vast combinatorial diversity of learner accessibility states.

---

### 3. Web Tool for Recognizing Defective Affordance Groups and Recommending Remediation

Expert evaluation of e-learning digital accessibility relies on visual, auditory, and manual inspection using standardized checklists to identify violations, document them, and propose remediation. Existing online tools are few, predominantly English-only, often require registration or paid subscriptions [24, 25, 27], and focus directly on raw WCAG checklists. The closest free, no-registration prototype is the W3C **WCAG-EM Report Tool** [26], which however lacks checklists tailored specifically to electronic educational content and does not generate concrete remediation recommendations.

To address this gap, a rule-based decision-support web tool was built using **Google Forms** and **Google Apps Script** connected through a shared **Google Sheets** database [23]. The user form presents the **38-item checklist** (**Appendix B**, `source/appendix-b-en.md`), grouped by the four defective affordance classes: hidden (10 items), false (8 items), unsuccessful (17 items), and phantom (3 items). Each item is phrased as a concrete, observable accessibility issue understandable by evaluators without deep technical WCAG expertise—for example: *"Text is presented as an image rather than plain text — a screen reader cannot read it"* (violating WCAG 2.2 criteria **1.4.5** and **1.4.9**; hidden affordance).

After form submission, the Apps Script reads the selected items, maps them against the lookup table, retrieves the defective affordance class, corresponding WCAG 2.2 guidelines and testable criteria, concrete proxy-affordance remediation recommendations, and the area of responsibility (*author*, *web developer*, or *joint work*), and emails a structured **HTML report** attachment alongside a summary breakdown in the email body (**Figure 4**).

[![Figure 4. Sample report from the accessibility checking tool, in Russian; an English version follows below the image](../docs/assets/figures/figure-4-original-ru.png)](../docs/assets/figures/figure-4-original-ru.png)

*Figure 4. Report on checking the accessibility of an electronic educational resource (original in Russian).*

<details markdown="1">
<summary>English text of Figure 4</summary>

**Accessibility check report**

**Resource name:** Web accessibility in e-learning  
**Resource link:** stepik.org/course/64025

**Generation date:** 06.08.2026, 13:58:15  
**Total violations found:** 1  
**Breakdown by responsibility:** Author: 1

**HIDDEN AFFORDANCES (1 violation)**

**Text is presented as an image rather than plain text — a screen reader cannot read it.**

**WCAG 2.2 guideline:** 1.4 Distinguishable  
**WCAG 2.2 testable criteria:** 1.4.5 Images of Text; 1.4.9 Images of Text (No Exception)

**Recommendations (proxy affordances):**

1. Replace images of text with real HTML text.
2. If replacement is not possible (for example, a logo), add an alt attribute with the same text.
3. For long text images (code screenshots, document scans), add a full text transcription below the image or as a separate file.
4. Do not use images to present meaningful blocks of text.

**Responsible:** Author

*Recommendations are based on the WCAG 2.2 standard.*

</details>


Key advantages over existing tools: tailored to educators; organizes violations by defective affordance class; provides concrete, actionable remediation steps; automatically assigns responsibility; requires no registration, login, or fee; and stores no personal data.

Manual testing covered 35 runs across four scenarios—1 random item (10 runs), 2 items (10 runs), 5 items (10 runs), and all 38 items (5 runs)—achieving a **100% error-free report generation and delivery rate**.

---

## Discussion

Integrating K. Lewin's psychological field theory [15], J. Gibson's affordance theory [16], and WCAG 2.2 [14] into a single methodological framework for e-learning accessibility is proposed here for the first time. Prior studies applied psychological field theory separately to analyze motivation and educational barriers [28–31] and affordance theory separately to study learner interaction with e-learning tools [32–44], without unifying them with WCAG checklists.

Viewing e-learning affordances as structural elements of the learner's psychological field bridges technical compliance checks and pedagogical impact: WCAG 2.2 identifies *what* is violated, while psychological field analysis explains *what type of barrier* emerged, *which substitute actions* it triggers, and *why* a learner drops out of the educational situation. Furthermore, WCAG 2.2 does not cover complete absence of action possibilities (*lost affordances*) or interface overload (*redundant affordances*), suggesting avenues for expanding future WCAG iterations.

Seven research and practical prospects follow from this framework:
1. Explaining WCAG 2.2 through psychological field and affordance categories enables methodological tools for educators, tutors, and instructional designers without technical accessibility expertise.
2. Affordance classification supports modeling learner behavior and predicting substitute actions across accessibility scenarios.
3. The online accessibility assessment tool [23] can be integrated into quality assurance workflows for e-learning resources and online courses.
4. The framework can extend to other accessibility standards for web content, software, mobile apps, and digital documents.
5. The open dataset [22] can underpin training modules for digital accessibility specialists.
6. The classification provides a knowledge base for AI-assisted expert systems that recommend remediation from observed symptoms.
7. Defective field analysis justifies adding criteria for *lost* and *redundant* affordances to future accessibility checklists.

**Limitations:** (1) The affordance classification is currently theoretical and requires empirical validation with real learners in live digital educational environments; (2) the online web tool has not yet undergone external expert or broad-user validation to confirm practical usability and effectiveness.

---

## Conclusion

This study proposes and pilots a methodological approach to analyzing digital accessibility in e-learning by integrating K. Lewin's psychological field theory [15], J. Gibson's concept of affordances [16], and WCAG 2.2 provisions [14]. Based on testable WCAG 2.2 criteria, a three-type, twelve-class affordance classification was created—covering actual affordances (normative action possibilities), defective affordances (accessibility barriers), and proxy affordances (remediation mechanisms)—spanning the complete lifecycle from e-learning design to violation correction. A Google Forms and Google Apps Script web tool formalizes and simplifies violation recognition, analysis, and remediation, providing a cognitively transparent bridge from technical WCAG 2.2 requirements to pedagogically grounded decisions.

---

## References

1. Mayes T., de Freitas S. *Review of E-Learning Theories, Frameworks and Models*. London: JISC e-Learning Models Desk Study; 2004. 44 p.
2. Kahiigi E.K., Ekenberg L., Hansson H., Danielson F.T., Danielson M. Exploring the e-Learning State of Art. *Electronic Journal of e-Learning*. 2008; 6(2): 149–160.
3. Andrews R. Does e-learning require a new theory of learning? Some initial thoughts. *Journal for Educational Research Online*. 2011; 3(1): 104–121. DOI: 10.25656/01:4684.
4. Arasteh B., Pirahesh S., Zakeri A., Arasteh B. Highly available and dependable e-learning services using grid system. *Procedia - Social and Behavioral Sciences*. 2014; 143: 471–476. DOI: 10.1016/j.sbspro.2014.07.519.
5. Obidat A.H. Bibliometric analysis of global scientific literature on the accessibility of an integrated e-learning model for students with disabilities. *Contemporary Educational Technology*. 2022; 14(3). DOI: 10.30935/cedtech/12064.
6. Yuwono J., Anwar M., Sari E.K., Rejeki D.S. Innovation in online learning and accessibility for university students with disabilities. *Al-Ishlah: Jurnal Pendidikan*. 2022; 14(2): 1311–1320. DOI: 10.35445/alishlah.v14i2.1122.
7. Kosova Ye.A., Redkokosh K.I. Methodology for developing digital accessibility competencies: development and pilot testing on a Russian sample. *RUDN Journal of Psychology and Pedagogics*. 2022; 19(3): 488–509. DOI: 10.22363/2313-1683-2022-19-3-488-509. (In Russ.)
8. Brown J., Permvattana R., Hollier S., McKee J. Online learning & COVID-19: exploring digital accessibility. *Journal on Technology and Persons with Disabilities*. 2022: 82–96.
9. Jackson A.K. *Closing the digital divide: understanding organizational approaches to digital accessibility in higher education*. University of South Dakota, ProQuest Dissertations Publishing. 2023.
10. Kaufmann H.R., Kurth A., Shukla S., Tirrel H., Schäffner L. Inclusive online collaborative learning environments in vocational education. In: *Business Advancement through Technology Volume I*. Palgrave Macmillan, Cham; 2022: 241–270. DOI: 10.1007/978-3-031-07769-2_12.
11. Slootman M., Korthals Altes T., Domagała-Zyśk E., Nielandt B. E-inclusion. Towards inclusive digital learning. In: *Proceedings of the Erasmus Scientific Days 2022 (ESD 2022)*. 2023: 103–116. DOI: 10.2991/978-2-38476-036-7_10.
12. W3C. *Web Content Accessibility Guidelines (WCAG) 2.0*. 2008. https://www.w3.org/TR/WCAG20/
13. W3C. *Web Content Accessibility Guidelines (WCAG) 2.1*. 2018. https://www.w3.org/TR/2018/REC-WCAG21-20180605/
14. W3C. *Web Content Accessibility Guidelines (WCAG) 2.2*. 2023. https://www.w3.org/TR/WCAG22/
15. Lewin K. *Dynamic Psychology: Selected Works* (Eds. D.A. Leontiev, E.Yu. Patyaeva). Moscow: Smysl; 2001. 572 p. (In Russ.)
16. Gibson J.J. *The Ecological Approach to Visual Perception*. Houghton, Mifflin and Company; 1979. 346 p.
17. Norman D.A. Affordance, conventions, and design. *Interactions*. 1999; 6(3): 38–43. DOI: 10.1145/301153.301168.
18. Kosova Ye.A. Affordance theory as a tool for designing accessible e-learning. *Tomsk State University Journal*. 2026; 526: 167–180. DOI: 10.17223/15617793/526/20. (In Russ.)
19. Gaver W.W. Technology affordances. In: *Proceedings of the SIGCHI Conference on Human Factors in Computing Systems*. 1991: 79–84. DOI: 10.1145/108844.108856.
20. Still J.D. *Conceptualizing Design Affordances from a Cognitive Perspective*. Iowa State University; 2009. 114 p.
21. Bardone E. Affordances as abductive anchors. In: *Model-Based Reasoning in Science and Technology*. Springer Berlin Heidelberg; 2010: 135–157. DOI: 10.1007/978-3-642-15223-8_7.
22. Kosova Y. *WCAG 2.2 E-Learning Affordance Dataset: Classification and Psychological Field Structures*. Figshare. 2026. DOI: 10.6084/m9.figshare.32745591.
23. Kosova Ye.A. *Accessibility Assessment Checklist* [Google Forms]. 2026. (In Russ.)
24. *Accessible Web Helper*. accessibleweb.com. 2026.
25. *Axe Auditor – Manual accessibility testing*. Deque Systems, Inc. 2026. https://www.deque.com/axe/auditor/
26. *WCAG-EM Report Tool*. W3C. 2026. https://www.w3.org/WAI/eval/report-tool/
27. *Hugr*. Dig Inclusion. 2026. https://diginclusion.com/hugr/
28. Squires G. A European consideration of early school leaving as a process running through childhood: a model for inclusive action. *Education 3-13*. 2020; 48(3): 332–343. DOI: 10.1080/03004279.2019.1664412.
29. Davis J. The impact of role identity on student expectations. *Higher Education, Skills and Work-Based Learning*. 2015; 5(1): 42–52. DOI: 10.1108/HESWBL-08-2014-0041.
30. Liu W., Eckert T. Adolescents' perceptions of chronic self-concept, peer relations, and learning conditions. *Interactive Learning Environments*. 2014; 22(5): 649–667. DOI: 10.1080/10494820.2012.707125.
31. Venugopal V., Dongre A. Evaluation of e-learning in a department of Community Medicine as a response to COVID-19 pandemic. *Journal of Education and Health Promotion*. 2022; 11(1): 239. DOI: 10.4103/jehp.jehp_1492_21.
32. Antonenko P.D., Dawson K., Sahay S. A framework for aligning needs, abilities and affordances to inform design and practice of educational technologies. *British Journal of Educational Technology*. 2017; 48(4): 916–927. DOI: 10.1111/bjet.12466.
33. Conole G., Dyke M. What are the affordances of information and communication technologies? *ALT-J*. 2004; 12(2): 113–124. DOI: 10.1080/0968776042000216183.
34. Kirschner P., Strijbos J.-W., Kreijns K., Beers P.J. Designing electronic collaborative learning environments. *Educational Technology Research & Development*. 2004; 52(3): 47–66. DOI: 10.1007/BF02504675.
35. Bower M. Affordance analysis–matching learning tasks with learning technologies. *Educational Media International*. 2008; 45(1): 3–15. DOI: 10.1080/09523980701847115.
36. Dalgarno B., Lee M.J. What are the learning affordances of 3-D virtual environments? *British Journal of Educational Technology*. 2010; 41(1): 10–32. DOI: 10.1111/j.1467-8535.2009.01038.x.
37. Hadfield M., Jopling M. The development of an implementation model for ICT in education: An example of the interaction of affordances and multimodality. *Innovations in Education and Teaching International*. 2014; 51(6): 607–617. DOI: 10.1080/14703297.2014.924747.
38. Aagaard J. Magnetic and multistable: Reinterpreting the affordances of educational technology. *International Journal of Educational Technology in Higher Education*. 2018; 15(1): 4. DOI: 10.1186/s41239-017-0088-4.
39. Lainema K., Lainema T., Heinonen K., Hämäläinen R. Technological, Organisational and Socio-Interactional Affordances in Simulation-Based Collaborative Learning. In: *Balancing the Tension between Digital Technologies and Learning Sciences*. Cham: Springer International Publishing; 2021: 199–216. DOI: 10.1007/978-3-030-65657-7_12.
40. Lainema K., Syynimaa K., Lainema T., Hämäläinen R. Organizing for collaboration in simulation-based environments: An affordance perspective. *Journal of Research on Technology in Education*. 2023; 55(2): 307–323. DOI: 10.1080/15391523.2021.1962451.
41. Cope B., Kalantzis M. Conceptualizing e-learning. In: *E-Learning Ecologies*. Routledge; 2017. 45 p.
42. Simonian S., Chaker R., Kaplan J. Affordance en e-formation et régulation de l'apprentissage: une exploration dans un contexte d'études universitaires. *TransFormations: Recherche en éducation et formation des adultes*. 2019; 19: 1–12.
43. Young F., Cleveland B., Imms W. The affordances of innovative learning environments for deep learning: Educators' and architects' perceptions. *The Australian Educational Researcher*. 2020; 47(4): 693–720. DOI: 10.1007/s13384-019-00354-y.
44. Zhao X., Chen X., Cox A. Exploring the Affordances of Generative AI in Academic Writing for Disabled Students. In: *Proceedings of the 58th Hawaii International Conference on System Sciences*. 2025: 4941–4948. DOI: 10.24251/HICSS.2025.595.

---

## Information About the Author

**Yekaterina A. Kosova** (*Косова Екатерина Алексеевна*)  
Cand. Sci. (Pedagogical), Associate Professor, Head of the Department of Applied Mathematics  
Institute of Physics and Technology, V.I. Vernadsky Crimean Federal University, Simferopol, Russia  
Email: lynx99@inbox.ru
