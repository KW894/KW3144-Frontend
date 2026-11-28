console.log("Javascript is connected")

const{createApp} = Vue

const myApp = createApp({
    data() {
        return {
            sitename: "4 O'Clock Club",

            activeSection: "",

            displayCart: false,

            lesson:{
                subject: "Art and Crafts",
                location: "Hendon Libary",
                time: "4:00 PM - 6:00 PM",
                price: 15,
                availability: 5,
                image: "images/art-picture.jpg",
                alt: "Arts and crafts",
                id: 1001
            },
            cart:[]
     
     }

 },
    methods: {
    showSection(section){
        this.activeSection = section
        this.displayCart = false
    },
 
    addToCart() {
        this.cart.push(this.lesson.id)
        this.lesson.availability = this.lesson.availability - 1
    },

    toggleCart() {
        this.displayCart = !this.displayCart
        this.activeSection = "lessons"
    }
},
    computed:{
        canOrder() {
            return this.lesson.availability > 0
        },

        numberOfItems() {
            return this.cart.length
        }
    }

 
})
myApp.mount('#app')
