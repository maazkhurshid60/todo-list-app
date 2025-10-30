const { createApp } = Vue

createApp({
  data() {
    return {
      newTask: '',
      todos: [],
      editing: null,
      editedText: ''
    }
  },
  methods: {
    addTask() {
      if (this.newTask.trim() !== '') {
        this.todos.push({ text: this.newTask, done: false })
        this.newTask = ''
        this.saveTodos()
      }
    },
    deleteTask(index) {
      this.todos.splice(index, 1)
      this.saveTodos()
    },
    editTask(index) {
      this.editing = index
      this.editedText = this.todos[index].text
    },
    updateTask() {
      if (this.editedText.trim() !== '' && this.editing !== null) {
        this.todos[this.editing].text = this.editedText
        this.cancelEdit()
        this.saveTodos()
      }
    },
    cancelEdit() {
      this.editing = null
      this.editedText = ''
    },
    saveTodos() {
      localStorage.setItem('todos', JSON.stringify(this.todos))
    },
    loadTodos() {
      const saved = localStorage.getItem('todos')
      if (saved) {
        this.todos = JSON.parse(saved)
      }
    }
  },
  mounted() {
    this.loadTodos()
  }
}).mount('#app')
