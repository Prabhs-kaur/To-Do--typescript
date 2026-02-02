class Todo{
id: string;
text: string;

constructor(toodText: string){
this.text=toodText;
this.id= new Date().toISOString();
}

}





export default Todo;

