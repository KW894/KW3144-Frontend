console.log("Javascript is connected")

const{createApp} = Vue

const myApp = createApp({
    data() {
        return {
            sitename: "4 O'Clock Club",

            activeSection: "",

            lesson:{
                subject: "Art and Crafts",
                location: "Hendon Libary",
                time: "4:00 PM - 6:00 PM",
                price: 15,
                availability: 5,
                image: "images/art-picture.jpg",
                alt: "Arts and crafts"
            }
     
     }

 },
    methods: {
    showSection(section){
        this.activeSection = section
    }
 }
})
myApp.mount('#app')
