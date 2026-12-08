// Service page content.
// DRAFT COPY: written from the "Website Updates" document as a starting point.
// Amy to review and edit every field. Each page should be roughly 400–600 words in total.

export interface ServiceFaq {
  q: string;
  a: string;
}

export interface Service {
  slug: string;
  title: string; // H1 and card title
  metaTitle: string; // <title> without the site suffix
  description: string; // meta description, ~150–160 characters
  keywords: string[];
  intro: string[];
  whoFor: string[];
  helpWith: string[];
  sessions: string;
  approach: string;
  notFor?: string[];
  faqs: ServiceFaq[];
  // Matching home page service card title, so the card can link here.
  homeCardTitle?: string;
}

export const services: Service[] = [
  {
    slug: "grief-counselling",
    title: "Grief Counselling",
    metaTitle: "Grief Counselling in South Africa (Online & In-Person)",
    description:
      "Compassionate grief counselling online and in-person in South Africa. Support to process loss, including the death of a parent, and find a path through grief.",
    keywords: ["grief counselling", "grief counselling South Africa", "coping with the death of a parent", "online grief counselling"],
    homeCardTitle: "Loss & Grief",
    intro: [
      "Grief can arrive in many forms: the death of someone you love, the end of a relationship, the loss of a pregnancy, a job, a home, or a version of your life you expected. Grief is not something to be fixed, and there is no right timeline for it.",
      "Counselling offers a steady, confidential space to say what you have not yet been able to say, to make sense of what has changed, and to find ways of carrying the loss that feel workable for you.",
    ],
    whoFor: [
      "Anyone grieving the death of a parent, partner, child, friend or other loved one",
      "People who feel stuck, numb or overwhelmed, or who cannot function the way they used to",
      "People whose grief is complicated by guilt, anger, relief or unfinished conversations",
      "Anyone who has been told they should be “over it by now”",
    ],
    helpWith: [
      "Making sense of the emotions that come with loss",
      "Coping with anxiety, low mood or sleep changes linked to grief",
      "Navigating family dynamics and changing roles after a death",
      "Finding ways to keep a loved one’s memory part of your life",
      "Rebuilding routine and a sense of meaning",
    ],
    sessions:
      "Sessions last between 45 minutes and one hour, online via Google Meet or in-person in Hillcrest, KZN. We begin with what has brought you to counselling and what you need most right now. You set the pace: some sessions are mostly talking, others focus on specific coping strategies or memories.",
    approach:
      "I work from a person-centred, integrative framework. You are the expert in your own life, and together we build an approach that fits you. I will not tell you how to grieve. My role is to walk alongside you and help you find your own way through.",
    faqs: [
      {
        q: "How do I know if I need grief counselling?",
        a: "If your grief is affecting your work, relationships, health or daily life, or if you feel stuck, counselling can help. You do not need to be in crisis to reach out.",
      },
      {
        q: "Is grief counselling only for recent losses?",
        a: "No. Some people come soon after a loss. Others come months or years later, when the grief resurfaces or they feel ready to look at it.",
      },
      {
        q: "Can I have grief counselling online?",
        a: "Yes. Online sessions via Google Meet work well for many people. You need a private space and a stable internet connection.",
      },
    ],
  },
  {
    slug: "trauma-counselling",
    title: "Trauma Counselling",
    metaTitle: "Trauma Counselling in South Africa (Online & In-Person)",
    description:
      "Gentle, trauma-informed counselling online and in-person in South Africa to help you process difficult experiences and move forward at your own pace.",
    keywords: ["trauma counselling", "trauma therapy online", "trauma counselling South Africa", "trauma-informed counselling"],
    homeCardTitle: "Trauma Counselling",
    intro: [
      "Trauma can follow a single overwhelming event or build up over time, through experiences such as abuse, neglect, accidents, violence, or living with ongoing stress. If you notice that there is a you before the event and a you after the event or you are feeling disconnected from yourself or others, now is a good time to reach out.",
      "My approach is trauma-informed. That means we move at a pace that feels safe, you stay in control of what you share, and we build stability before going deeper.",
    ],
    whoFor: [
      "Those who are working through difficult or distressing experiences, whether recent or from the past.",
      "People who find themselves stuck as a result of what’s happened to them.",
      "Those who often feel on edge, overwhelmed, emotionally disconnected or easily unsettled by certain situations.",
      "People who have been carrying difficult experiences on their own and feel ready to start talking about them.",
    ],
    helpWith: [
      "Understanding how trauma affects your body, thoughts and relationships",
      "Building grounding and regulation skills for difficult moments",
      "Processing memories at a pace you can manage",
      "Reducing avoidance and reclaiming everyday life",
      "Rebuilding trust in yourself and in others",
    ],
    sessions:
      "Early sessions focus on safety, stability and understanding your story at a manageable pace. Later work may involve processing specific experiences, always with you in control of how much you share. Sessions last 45 minutes to one hour, online or in-person in Hillcrest, KZN.",
    approach:
      "I am not in a rush. Trauma-informed work means you are never pushed to revisit something before you are ready, and you can pause or stop at any time. Building a felt sense of safety comes first, because everything else rests on it.",
    faqs: [
      {
        q: "Do I need to share the details of what happened?",
        a: "No. You decide how much to share and when. Many people start with how they are feeling now rather than with the event itself.",
      },
      {
        q: "Is trauma counselling the same as trauma therapy?",
        a: "The terms are often used interchangeably. Trauma counselling is carried out by a trained trauma counsellor whereas trauma therapy is carried out by a trained psychotherapist. Trauma therapy may be necessary when there is complex trauma and significant dysfunction and impairment in your life or when trauma counselling is not reaping benefits for you. With both trauma counselling and trauma therapy the approach needs to feel safe and useful for you.",
      },
      {
        q: "How long does trauma counselling take?",
        a: "There is no set length. Some people benefit from a few months of focused work; others choose longer-term support. We review progress regularly.",
      },
    ],
  },
  {
    slug: "anxiety-depression-counselling",
    title: "Counselling for Anxiety & Depression Management",
    metaTitle: "Anxiety & Depression Counselling in South Africa (Online & In-Person)",
    description:
      "Counselling online and in-person in South Africa for anxiety, depression and low mood. Practical, evidence-informed support to help you regain control and hope.",
    keywords: ["anxiety counselling", "depression counsellor", "low mood counsellor", "how to stop overthinking", "anxiety counselling South Africa"],
    homeCardTitle: "Emotional Wellbeing, Anxiety and Depression Management",
    intro: [
      "Anxiety and low mood can make even the simplest parts of everyday life feel difficult. You might find yourself worrying about things constantly, struggling to quieten your thoughts, finding it hard to relax, or feeling low, disconnected and lacking motivation, sometimes without really knowing why.",
      "Counselling offers a space to explore what might be contributing to these feelings, make sense of what you're experiencing and develop practical ways to navigate everyday challenges and feel more like yourself again.",
      "Counsellors do not provide medical diagnosis of anxiety or depression.",
    ],
    whoFor: [
      "People experiencing persistent worry or overthinking",
      "Those feeling low, hopeless, tired or disconnected from things they used to enjoy",
      "People whose anxiety or low mood is affecting work, study or relationships",
      "Anyone looking for support alongside, not instead of, medical care",
    ],
    helpWith: [
      "Recognising anxious and depressive thought patterns",
      "Learning evidence-informed coping and regulation strategies",
      "Managing overthinking and the urge to avoid",
      "Rebuilding routine, energy and motivation",
      "Understanding your triggers and building resilience",
    ],
    sessions:
      "Sessions last 45 minutes to one hour. We start by mapping what you are experiencing and what has helped or hindered in the past. We then work on practical strategies you can try between sessions, reviewing what works and adjusting as we go.",
    approach:
      "My work is evidence-informed and grounded in empathy. I will help you understand your experience and give you tools you can use, with you as the expert on your own life.",
    faqs: [
      {
        q: "How is counselling different from medication?",
        a: "Counselling and medication can work well together. Counselling focuses on understanding and skills. Medication is an informed medical decision to make with your doctor. If you are unsure of whether you need a medical diagnosis or medication this is something that can be discussed in counselling and we can work together to identify appropriate next steps for you.",
      },
      {
        q: "Do I need a diagnosis to book?",
        a: "No. You do not need a formal diagnosis. If you are unsure whether counselling is right for you, the free 15-minute consultation is a good place to start.",
      },
      {
        q: "What if I am in crisis?",
        a: "Counselling is not an emergency service. If you are at risk of harming yourself, contact your nearest emergency service or a crisis line straight away. In South Africa, SADAG’s helpline is 0800 567 567 (24 hours).",
      },
    ],
  },
  {
    slug: "addiction-counselling",
    title: "Substance Use and Recovery Support",
    metaTitle: "Substance Use & Recovery Support in South Africa (Online & In-Person)",
    description:
      "Non-judgemental counselling online and in-person in South Africa for people concerned about their substance use and for those in recovery.",
    keywords: ["addiction counsellor", "alcohol addiction counselling", "support for a loved one’s addiction", "recovery counselling South Africa"],
    homeCardTitle: "Recovery Support",
    intro: [
      "Sometimes, our relationship with alcohol or other substances can begin to affect our wellbeing, relationships, work or everyday lives in ways we hadn't anticipated. You might have started noticing patterns that concern you, feel that your substance use is no longer serving you, or simply want to make some changes.",
      "Counselling offers a non-judgemental space to explore your relationship with substances, understand what may be contributing to these patterns and work towards healthier ways of coping.",
      "For those already in recovery, counselling can also provide additional support in navigating life's challenges, strengthening the changes you've made and building a recovery that feels sustainable in the long term.",
    ],
    whoFor: [
      "People wanting to reduce or stop alcohol or substance use",
      "People in early or ongoing recovery who want support alongside other programmes or groups",
      "Family members and partners of someone with an addiction",
      "Anyone whose use has started to affect their work, health or relationships",
    ],
    helpWith: [
      "Understanding triggers, cravings and patterns of use",
      "Building healthier ways to cope",
      "Managing shame, guilt and relapse",
      "Repairing trust and communication with loved ones",
      "Setting boundaries that protect your recovery or wellbeing",
    ],
    notFor: [
      "People in active addiction where specialised addiction counselling, rehabilitation, detox or psychiatric support may be needed.",
    ],
    sessions:
      "Sessions last 45 minutes to one hour, online or in-person. We start with your goals and what you have tried before. Sessions are non-judgemental, and you do not need to feel “ready” to talk.",
    approach:
      "Recovery is rarely a straight line, and a slip is not a failure. We focus on understanding what is happening and on what you want, one step at a time.",
    faqs: [
      {
        q: "Do I need to stop using before starting counselling?",
        a: "No. You do not need to stop using before starting counselling. This service is suitable for people who are still using alcohol or other substances but have begun to recognise that their use may be negatively affecting their wellbeing, relationships or everyday lives, and would like support in making changes. However, this is not a specialist addiction counselling service. If you are experiencing active addiction or require support with detoxification or more intensive addiction treatment, a specialist service would be more appropriate. Clients must be sober when attending sessions.",
      },
      {
        q: "Can family members book sessions?",
        a: "Yes. Loved ones affected by someone else’s addiction can book their own sessions. Your support matters in its own right.",
      },
      {
        q: "Is counselling the same as a rehab programme?",
        a: "No. Counselling is one-to-one support. It can sit alongside a programme, a support group or medical treatment. If rehabilitation is necessary it must be your first step.",
      },
    ],
  },
  {
    slug: "couples-counselling",
    title: "Relationships, Boundaries, and Behavioural Patterns",
    metaTitle: "Relationship & Boundaries Counselling in South Africa (Online & In-Person)",
    description:
      "Individual counselling online and in-person in South Africa to understand relationship patterns, build healthier boundaries and relate better to yourself and others.",
    keywords: ["relationship counselling", "boundaries counselling", "people pleasing", "relationship patterns counselling South Africa"],
    homeCardTitle: "Relationships, Boundaries & Behavioural Patterns",
    intro: [
      "The way we relate to ourselves and others can have a significant impact on our overall wellbeing. Sometimes, we find ourselves repeating the same patterns in relationships, struggling to communicate our needs, finding it difficult to say no or putting other people's needs ahead of our own.",
      "Perhaps you feel stuck in familiar patterns, struggle to maintain healthy boundaries or find yourself having the same difficulties in different relationships. Counselling offers an opportunity to better understand these patterns, explore where they may come from and consider the changes you'd like to make.",
      "Together, we can work towards greater self-awareness, healthier boundaries and more fulfilling relationships with yourself and those around you.",
    ],
    whoFor: [
      "People who keep repeating the same patterns in different relationships",
      "Those who find it difficult to say no or to communicate their needs",
      "People who tend to put others' needs ahead of their own",
      "Anyone who would like to build healthier boundaries and more fulfilling relationships",
    ],
    helpWith: [
      "Understanding your relationship patterns and where they may come from",
      "Learning to communicate your needs",
      "Building and maintaining healthy boundaries",
      "Recognising patterns of behaviour that no longer serve you",
      "Exploring the changes you would like to make",
    ],
    sessions:
      "This is individual counselling. Sessions last 45 minutes to one hour, online via Google Meet or in-person in Hillcrest, KZN. We start with what has brought you to counselling and the patterns you have noticed, then explore them at a pace that feels comfortable for you.",
    approach:
      "I am non-judgemental and person-centred. My aim is to help you build self-awareness and make the changes that matter to you, with you as the expert on your own life.",
    faqs: [
      {
        q: "Is this couples counselling?",
        a: "No. This is individual counselling that focuses on your own patterns, boundaries and relationships, with yourself and with others.",
      },
      {
        q: "Do I need to be in a relationship to book?",
        a: "No. These patterns can show up in friendships, family, work and romantic relationships, and you can explore them whether or not you are currently with a partner.",
      },
      {
        q: "Can we do this online?",
        a: "Yes. You need a private space and a stable internet connection.",
      },
    ],
  },
];

export const getService = (slug: string) => services.find((s) => s.slug === slug);
