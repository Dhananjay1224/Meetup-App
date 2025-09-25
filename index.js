const express = require("express");
const initDataBase = require("./db/db.connect");
const Event = require("./models/event.models");
const app = express();
app.use(express.json());  // middleware

const cors = require("cors");
const corsOptions = {
  origin: "*",
  credentials: true,
  optionSuccessStatus: 200,
};

app.use(cors(corsOptions));

initDataBase();

const newEvent =  {
    title: "Urban Marathon",
    startDateAndTime: {
      date: "Sun Feb 11 2024",
      time: "5:30:00 AM IST",
      timezone: "IST",
    },
    endDateAndTime: {
      date: "Sun Feb 11 2024",
      time: "11:00:00 AM",
    },
    typeOfEvent: "offline",
    hostedBy: "RunCity",
    details: "Join the annual city marathon—routes for professionals, beginners, and families.",
    dressCode: "Athletic",
    ageRestrictions: "10 and above",
    eventTags: ["sports", "marathon", "fitness"],
    speakers: [
      {
        speakerName: "Dinesh Menon",
        speakerImgUrl: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=facearea&w=256&h=256&facepad=2",
        currentRole: "Fitness Coach",
      }
    ],
    price: 350,
    venue: {
      street: "Main Stadium Road",
      Area: "Near Lake Park",
      city: "Chennai",
      zipcode: 600027,
    },
    posterUrl: "https://images.unsplash.com/photo-1503676382389-4809596d5290?auto=format&fit=crop&w=600&q=80",
    frontImgUrl: "https://images.unsplash.com/photo-1504384308090-c894fdcc538d?auto=format&fit=crop&w=600&q=80",
  }

app.get("/", (req,res) => {
    res.send("This is an event server");
});

const createEvent = async (newevent) => {
    try{
        const createdEvent = await new Event(newevent);
        createdEvent.save();
        console.log("Event added successfully", createdEvent);
    } catch(error) {
        console.log("Error in creating event", error);
    }
};

//createEvent(newEvent);

app.get("/events", async (req,res) => {
    try {
        const getAllEvents = await Event.find();
        if(getAllEvents !== 0) {
            res.json(getAllEvents);
        } else {
            res.status(400).json({error: "Events not found.."});
        }
    } catch(error) {
        res.status(500).json({error: "Error in connecting to database"});
    }
});

app.get("/details/:id", async (req,res) => {
    try {
        const eventDetails = await Event.findById(req.params.id);
        if(eventDetails !== 0) {
            res.json(eventDetails);
        } else {
            res.status(400).json({error: "Event not found.."});
        }
    } catch(error) {
        res.status(500).json({error: "Error in connecting to database"});
    }
})

const PORT = 3000;
app.listen(PORT, () => {
    console.log("Server is running on port", PORT);
})