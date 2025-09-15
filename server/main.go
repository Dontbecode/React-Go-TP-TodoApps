package main // mendeklarasikan bahwa file ini adalah package utama (main) yang akan dieksekusi pertama kali

import (
	"fmt" // mengimpor package fmt, digunakan untuk menampilkan output ke terminal
	"log" // mengimpor package log, digunakan untuk mencatat log error

	"github.com/gofiber/fiber/v2" // mengimpor package fiber, framework web untuk membuat REST API
	"github.com/gofiber/fiber/v2/middleware/cors"
)

// Mendefinisikan struct Todo yang merepresentasikan data todo
type Todo struct {
	ID    int    `json:"id"`    // field ID bertipe integer, akan di-encode ke JSON dengan key "id"
	Title string `json:"title"` // field Title bertipe string, akan di-encode ke JSON dengan key "title"
	Done  bool   `json:"done"`  // field Done bertipe boolean, akan di-encode ke JSON dengan key "done"
	Body  string `json:"body"`  // field Body bertipe string, akan di-encode ke JSON dengan key "body"
}

func main() { // fungsi utama yang akan dijalankan pertama kali

	fmt.Print("Hello World") // menampilkan teks "Hello World" ke terminal

	app := fiber.New() // membuat instance baru dari aplikasi Fiber

	app.Use(cors.New(cors.Config{
		AllowOrigins: "http://localhost:5173",         // perbaiki typo
		AllowMethods: "GET,POST,PATCH,DELETE,OPTIONS", // methods HTTP yg diizinkan
		AllowHeaders: "Content-Type, Authorization",   // header yg diizinkan
	}))

	todos := []Todo{} // membuat slice kosong untuk menampung data todo

	// Mendefinisikan route GET pada endpoint /healthcheck
	app.Get("/healthcheck", func(c *fiber.Ctx) error { // fungsi handler untuk route /healthcheck
		return c.SendString("OK") // mengirimkan response string "OK" jika endpoint diakses
	})

	// Mendefinisikan route POST pada endpoint /api/todos
	app.Post("/api/todos", func(c *fiber.Ctx) error { // fungsi handler untuk route /api/todos
		todo := &Todo{} // membuat pointer struct Todo kosong untuk menampung data dari request body

		// Mengambil data dari request body dan mem-parsing ke struct Todo
		if err := c.BodyParser(todo); err != nil { // jika terjadi error saat parsing body
			return err // kembalikan error
		}

		// Validasi: jika field Title kosong, kembalikan response error
		if todo.Title == "" {
			return c.Status(fiber.StatusBadRequest).JSON(fiber.Map{ // mengirim response error dengan status 400
				"error":   "Title is required", // pesan error
				"success": true,                // status sukses (seharusnya false, tapi mengikuti kode asli)
				"data":    todos,               // data todos yang sudah ada
				"message": "Todo created",      // pesan sukses (seharusnya error, tapi mengikuti kode asli)
			})
		}

		todo.ID = len(todos) + 1 // mengisi field ID dengan urutan berdasarkan jumlah data todos

		todos = append(todos, *todo) // menambahkan todo baru ke slice todos

		return c.JSON(todos) // mengirimkan seluruh data todos dalam format JSON sebagai response
	})

	// Mendefinisikan route PATCH pada endpoint "api/todos/:id/done" dengan handler function
	app.Patch("api/todos/:id/done", func(c *fiber.Ctx) error {
		// Mengambil parameter "id" dari URL dan mengkonversinya ke integer
		id, err := c.ParamsInt("id")

		// Jika terjadi error saat parsing id, kembalikan response status 401 dengan pesan "Invalid id"
		if err != nil {
			return c.Status(401).SendString("Invalid id")
		}
		// Melakukan iterasi pada slice todos untuk mencari todo dengan ID yang sesuai
		for i, t := range todos {
			// Jika ditemukan todo dengan ID yang sama
			if t.ID == id {
				// Set field Done pada todo tersebut menjadi true
				todos[i].Done = true
				// Keluar dari loop setelah menemukan dan mengubah todo
				break
			}
		}
		// Mengembalikan seluruh data todos dalam format JSON sebagai response
		return c.JSON(todos)
	})

	app.Get("api/todos/", func(c *fiber.Ctx) error {
		return c.JSON(todos)

	})

	// Mendefinisikan route GET pada endpoint "api/todos/:id" dengan handler function
	app.Get("api/todos/:id", func(c *fiber.Ctx) error {
		// Mengambil parameter "id" dari URL dan mengkonversinya ke integer
		id, err := c.ParamsInt("id")

		// Jika terjadi error saat parsing id, kembalikan response status 401 dengan pesan "Id salah"
		if err != nil {
			return c.Status(401).SendString("Id salah")
		}

		// Melakukan iterasi pada slice todos untuk mencari todo dengan ID yang sesuai
		for _, t := range todos {
			// Jika ditemukan todo dengan ID yang sama
			if t.ID == id {
				// Mengembalikan data todo yang ditemukan dalam format JSON sebagai response
				return c.JSON(t)
			}
		}

		// Jika todo dengan ID yang dicari tidak ditemukan, kembalikan response status 404 dengan pesan error
		return c.Status(404).JSON(fiber.Map{
			"error": "Todo dengan ID tersebut tidak ditemukan",
		})
	})

	// Menjalankan server pada port 4000, jika terjadi error maka log.Fatal akan mencetak error dan menghentikan program
	log.Fatal(app.Listen(":4000"))
}
