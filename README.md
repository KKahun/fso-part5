# Fullstack Open part 5 submission

This project is a blog list application. The backend, frontend, and end-to-end
tests are contained in separate folders.

To run the application, ```npm install``` must be run in each directory. Then
a .env file must be created in the backend folder (/bloglist) with the
following variables:

MONGODB_URI (for accessing the database on Mongo DB)
TEST_MONGODB_URI (for accessing the separate testing database on Mongo DB)
PORT=3003
SECRET (for password encryption, can be any string)

To run the app: run ```npm run dev``` from both bloglist/ and
bloglist-frontend/.

To test the app: run ```npm run start:test``` from bloglist/ and
```npm run dev``` from bloglist-frontend/. Then run ```npm test -- --ui``` from
bloglist-tests/.

This project has no production build.