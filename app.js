console.log("Javascript is connected")

const{createApp} = Vue

const myApp = createApp({
    data() {
        return {
            sitename: "4 O'Clock Club",

            activeSection: "",

            displayCart: false,

            lessons: lessonsArray,

            cart:[]
     
     }

 },
    methods: {
    showSection(section){
        this.activeSection = section
        this.displayCart = false
    },
 
    addToCart(lesson) {
        this.cart.push(lesson.id)
        lesson.availability = lesson.availability - 1
    },
    
    canAddToCart(lesson) {
        return lesson.availability > 0

    },

    toggleCart() {
        this.displayCart = !this.displayCart
        this.activeSection = "lessons"
    }
},
    computed:{

        numberOfItems() {
            return this.cart.length
        }
    }

 
})
myApp.mount('#app')
