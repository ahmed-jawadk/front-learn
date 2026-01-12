const app= Vue.createApp({
/*     template:'<h2> I am Template </h2>'
 */    data(){
        return{
             
            url:"https://www.youtube.com/",
            showBooks:true,
            books: [{title:"the miserables",author:"Vector Hugo", img:'./images/download.png', isfav:true},
             {title:"the three muskters",author:"alexnder Dumas",img:'./images/musk.webp', isfav:false},
            {title:"1984",author:"Geroge Orwyl", img:'./images/1984.jfif',isfav:true}
            ]
        }
        
    },
    methods:{
            changeTitle(title){
                this.title=title
            },
            ToggleShowBooks(){
                this.showBooks=!this.showBooks
            },
            handleEvent(e, data){
                console.log(e,e.type)
                if(data){
                    console.log(data)
                }
            },
            handleMouseMove(e){
                this.x=e.offsetX
                this.y=e.offsetY
            },
            toggleFav(book){
                 book.isfav=!book.isfav
            }
        },


    computed:
    {
        filteredBooks(){
            return this.books.filter((book)=>book.isfav)
        }
    }
})
app.mount('#app')

