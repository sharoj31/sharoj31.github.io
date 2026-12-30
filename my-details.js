/*
  THIS IS THE ONLY FILE YOU NEED TO EDIT.

  Change only the words between the "quote marks".
  Keep every quote mark and every comma where it is.
  To hide a contact line, leave it empty, like this: ""

  TO ADD PHOTOS
  1. Put the photo in the "photos" folder, for example house1.jpg
  2. Write its name in that project, like this:   photos: ["house1.jpg"]
     More than one photo:                         photos: ["house1.jpg", "house2.jpg"]
     The first photo is the one shown on the Works page.

  size:    "wide" or "small"
  type:    any word you like. It becomes a filter button.
  drawing: the sample picture shown until you add a photo.

  TO REMOVE A PROJECT: delete everything from its { to its },
  TO ADD A PROJECT: copy one whole { ... }, and paste it below.
*/

window.SITE = {

  email:     "hello@vastukatha.example",
  phone:     "(555) 555-0142",
  address:   "12 Sample Street, Your City",
  hours:     "Monday to Friday, 9 am to 5 pm",
  instagram: "",

  projects: [

    {
      name:  "Hillside house",
      type:  "Residential",
      about: "A family house set into a slope, with the living floor reaching out over the garden.",
      photos: [],
      size:  "wide",
      drawing: 1
    },

    {
      name:  "Valley footbridge",
      type:  "Engineering",
      about: "A steel truss crossing that carries people over the river on two slim piers.",
      photos: [],
      size:  "wide",
      drawing: 2
    },

    {
      name:  "Brick apartments",
      type:  "Residential",
      about: "Stacked homes in brick, each with a planted balcony.",
      photos: [],
      size:  "small",
      drawing: 3
    },

    {
      name:  "Corner tower",
      type:  "Commercial",
      about: "Offices on a tight corner plot, shaded by deep vertical fins.",
      photos: [],
      size:  "small",
      drawing: 4
    },

    {
      name:  "Community library",
      type:  "Civic",
      about: "One generous roof over reading rooms that open to the street.",
      photos: [],
      size:  "small",
      drawing: 5
    },

    {
      name:  "Steel frame workshop",
      type:  "Engineering",
      about: "A long-span frame that keeps the workshop floor free of columns.",
      photos: [],
      size:  "small",
      drawing: 6
    },

    {
      name:  "Terraced garden",
      type:  "Landscape",
      about: "A steep site shaped into walkable terraces with stone walls and a shaded pavilion.",
      photos: [],
      size:  "wide",
      drawing: 7
    },

    {
      name:  "Riverside market",
      type:  "Commercial",
      about: "Folded roofs over open stalls, built from one repeated timber bay.",
      photos: [],
      size:  "wide",
      drawing: 8
    },

  ]
};
