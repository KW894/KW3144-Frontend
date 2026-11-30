console.log("Javascript is connected")

const{createApp} = Vue

const myApp = createApp({
    data() {
        return {
            sitename: "4 O'Clock Club",

            activeSection: "",

            displayCart: false,

            lessons: lessonsArray,

            cart:[],

            sortBy: "subject",
            sortOrder: "asc",

     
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
    },
    
    cartItemCount(id) {
        let count = 0

        for (let i = 0; i < this.cart.length; i++ ) {
            if (this.cart[i] === id) {
                count = count + 1 
            }
        }
        return count 
    },

    removeFromCart(lesson) {
            let index = this.cart.indexOf(lesson.id)
            if(index !== -1) {
                this.cart.splice(index, 1)
                lesson.availability = lesson.availability + 1
            }
        }

},
    computed:{

        numberOfItems() {
            return this.cart.length
        },

        totalPrice() {
            let total = 0
            for(let i = 0; i < this.lessons.length; i ++) {
                let lesson = this.lessons[i]
                total= total + (lesson.price * this.cartItemCount(lesson.id))
            }

            return total
        },

        sortedLessons() {
            let sortBy = this.sortBy
            let sortOrder = this.sortOrder

            function compare(a,b) {
            if (sortOrder === "asc") {
                if(a[sortBy] > b[sortBy]) return 1
                if(a[sortBy] < b[sortBy]) return -1
            } else {
                if(a[sortBy] > b[sortBy]) return -1
                if(a[sortBy] < b[sortBy]) return 1
            }

                return 0
        }

            return this.lessons.slice().sort(compare)
    }
        }
    

   

 
})
myApp.mount('#app')
