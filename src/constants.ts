import { QuizData } from './types';

export const QUIZ_DATA: QuizData = {
  title: "IELTS Listening Part 2: Cycling Courses in London",
  transcript: `Speaker: There's been a great deal of interest lately in encouraging people to use bicycles instead of cars as a means of transport. But, not everyone is confident about riding a bike at the best of times, let alone in the middle of a city like London. Jack Hayes is a professional trainer who works for a London-based company, City Cyclists, which provides cycle training for the public. What exactly does the City Cyclists do, Jack?

Jack: Well, our basic purpose is to promote cycling as a sustainable form of transport. We believe the best way to promote cycling is to teach people to use their bike safely and with confidence. In European countries, people all learn their parents and they also learn in school. And when I tell them, I teach people to ride bikes, they laugh. They think it’s crazy. But here in London, it is completely different. You're approaching the point where a whole generation of people have grown up not being allowed by their parents to cycle because it was considered to be getting too dangerous. And so in turn, they can't teach their children. We believe in realistic training. So, if someone wants to use a bike regularly, say to get to work or school, we aim to train them by teaching them to ride on the actual roads they'll use, so they can develop the basic skills they need and build up their confidence that way. At City Cyclists, we believe cycling's for everyone, no matter what age or level of ability or mobility. We do complete beginners and also advanced courses. That's for urban cyclists who want to deal with things like riding in streets with complicated intersections and things like that. We don't promote the use of personal protective equipment for cyclists and we endorse the policy of the European Cyclists Federation that parents should be allowed to make an informed choice as to whether or not their child wears a helmet. We believe the key to safe cycling is assertiveness, taking your place on the road. This has to be instilled right from the beginning. Assertive road positioning and behavior is the key to safe cycling in congested urban environments. Some people are surprised that we don't promote the segregation of cyclists from motorized traffic, but we don't think that's practical in all urban environments. Instead, we teach people to use as much road space as they need to travel safely and effectively.

You now have some time to look at questions 15 to 20.

Now, listen and answer questions 15 to 20.

Jack: Now, as well as courses for individuals, City Cyclists provides a number of services from organizations. For example, we can deliver fun, safe cycle training activities at schools, arranging courses so that the disruption of curriculum time is kept to a minimum. As well as this, in order to promote safe cycling, we have provided training courses for employees and staff of local councils. And we are also increasingly looking at developing training courses in companies in order to help employers work towards green transport plans by helping to increase the number of stars cycling to work. Right, so that's a brief summary of what we do. If any listeners would like to find out more about the organization, you can have a look at our website. That's City Cyclist, citycyclist.uk. And in order to book lessons, you can either phone us on 02075624028 or do it online as an application form on our website. And you can just download that and send it in. We charge 27 pounds 50 per hour for one-to-one lessons, plus 6 pounds for each extra person. So you're looking at just 39 pounds 50 for a family of three, say. If you've never been on a bike in your life before, we reckon we can get you riding in one hour. However, for most people a course of road training usually takes 3 hours. But whether you're a parent or a child, an individual or an institution, we will be happy to discuss your special needs and make a program just for you.`,
  questions: [
    {
      id: 11,
      type: 'multiple-choice',
      text: "Jack says that in London these days many people",
      options: [
        "A. see cycling as a foolish activity",
        "B. have no experience of cycling",
        "C. take too many risks when cycling"
      ],
      correctAnswer: "B",
      explanation: "Jack mentions that a whole generation has grown up not being allowed to cycle, meaning they lack experience and cannot teach their children."
    },
    {
      id: 12,
      type: 'multiple-choice',
      text: "If people want to cycle to school or work, CityCyclist helps them by",
      options: [
        "A. giving cycling lessons on the route they take.",
        "B. advising them on the safest route to choose.",
        "C. teaching them basic skills on quiet roads first"
      ],
      correctAnswer: "A",
      explanation: "The speaker states they train people by teaching them to ride on the actual roads they will use for their commute."
    },
    {
      id: 13,
      type: 'multiple-choice',
      text: "Jack works with some advanced cyclists who want to develop",
      options: [
        "A. international competitive riding skills.",
        "B. knowledge of advanced equipment.",
        "C. confidence in complex road systems."
      ],
      correctAnswer: "C",
      explanation: "Advanced courses are for urban cyclists dealing with complicated intersections and complex road environments."
    },
    {
      id: 14,
      type: 'multiple-choice',
      text: "CityCyclist supports the view that cyclists should",
      options: [
        "A. have separate sections of the road from motor traffic.",
        "B. always wear protective clothing when cycling.",
        "C. know how to ride confidently on busy roads."
      ],
      correctAnswer: "C",
      explanation: "Jack emphasizes that assertive road positioning and behavior (confidence) are the keys to safe cycling in congested urban areas."
    },
    {
      id: 15,
      type: 'note-completion',
      text: "Organization 1",
      correctAnswer: ["B", "C", "E"],
      hint: "Enter A, B, C, D, or E",
      explanation: "Jack lists schools, local councils, and companies as organizations they provide services for."
    },
    {
      id: 16,
      type: 'note-completion',
      text: "Organization 2",
      correctAnswer: ["B", "C", "E"],
      hint: "Enter A, B, C, D, or E",
      explanation: "Jack lists schools, local councils, and companies as organizations they provide services for."
    },
    {
      id: 17,
      type: 'note-completion',
      text: "Organization 3",
      correctAnswer: ["B", "C", "E"],
      hint: "Enter A, B, C, D, or E",
      explanation: "Jack lists schools, local councils, and companies as organizations they provide services for."
    },
    {
      id: 18,
      type: 'note-completion',
      text: "Phone:",
      correctAnswer: "02075624028",
      explanation: "The speaker explicitly provides the phone number 02075624028 for booking lessons."
    },
    {
      id: 19,
      type: 'note-completion',
      text: "Cost (single person): £",
      correctAnswer: "27.50",
      explanation: "The charge for one-to-one lessons is stated as 27 pounds 50 per hour."
    },
    {
      id: 20,
      type: 'note-completion',
      text: "Usual length of course: (except complete beginners)",
      correctAnswer: ["3 hours", "three hours"],
      explanation: "Jack mentions that for most people, a course of road training usually takes 3 hours."
    }
  ]
};
