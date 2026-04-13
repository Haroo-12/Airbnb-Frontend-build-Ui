import { FiMapPin, FiPhone, FiMail } from "react-icons/fi";
export const footer = [
    {
        id : 1,
        label : "Contact Us",
      items :  [
             {
      icon: FiMapPin,
      text: "328 Queensberry Street, North Melbourne VIC 3051, Australia.",
    },
    {
      icon: FiPhone,
      text: "0123 456 789",
    },
    {
      icon: FiMail,
      text: "support@example.com",
    },
        ]

    } ,
    {
        id:2,
        label : "Company",
        items : [{text : "florida"} , {text :"losAngeles"} , {text : "Miami"} , {text : "NewYork"}],
    },
    {
        id:3,
        label : "Discover",
        items : [{text : "florida"} , {text :"losAngeles"} , {text : "Miami"} , {text : "NewYork"}],
    },
    {
        id : 4,
        label : "Newsletter",
        items : [{text : "we dont send spam so dont worry"}]
    }
]