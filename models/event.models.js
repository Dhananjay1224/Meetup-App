const mongoose = require("mongoose");

const EventSchema = new mongoose.Schema({
    title: {
        type: String,
        required: true,
    },
    startDateAndTime: {
        date: String,
        time: String,
        timezone: String,
    },
    endDateAndTime: {
        date: String,
        time: String,
    },
    typeOfEvent: {
        type: String,
        enum: ['online', 'offline', 'Online', 'Offline'],
    },
    hostedBy: {
        type: String,
        required: true,
    },
    details: String,
    dressCode: String,
    ageRestrictions: String,
    eventTags: [{
        type: String,
        required: true,
    }],
    speakers: [{
        speakerName: String,
        speakerImgUrl: String,
        currentRole: String,
    }],
    price: Number,
    venue: {
        street: String,
        Area: String,
        city: String,
        zipcode: Number,
    },
    posterUrl: String,
    frontImgUrl: String,
}, {
    timestamps: true,
});

const event = mongoose.model("event", EventSchema);

module.exports = event;