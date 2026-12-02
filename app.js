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

            search: "",

            customer: {
                name: "",
                phone: ""
            }

     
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
        },

        submitOrder() {
            alert("Your lessons have been confirmed!")
            this.cart = []
            this.customer.name = ""
            this.customer.phone = ""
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

            return this.filteredLessons.slice().sort(compare)
    },

        canCheckout() {
            return /^[a-zA-Z]+$/ .test (this.customer.name)
             && /^[0-9]+$/ .test (this.customer.phone)
             && this.cart.length > 0
        },

        filteredLessons() {
            let search = this.search.toLowerCase()
            return this.lessons.filter(lesson => {
                return lesson.subject.toLowerCase().includes(search) ||
                       lesson.location.toLowerCase().includes(search) ||
                       String(lesson.price).includes(search) ||
                          String(lesson.availability).includes(search)
            });
        },
    }

   

 
})
myApp.mount('#app')
