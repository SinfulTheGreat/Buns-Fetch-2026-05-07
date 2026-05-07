import { serve } from "bun";
import index from "./index.html";
import { sql, SQL } from "bun";


const db = new SQL("sqlite://database.db");

//#region Migrations

await db`
  CREATE TABLE IF NOT EXISTS posts (
    PostID int AUTO_INCREMENT PRIMARY KEY,
    PostTitle varchar(255) NOT NULL,
    PostDescription varchar(255) NOT NULL,
    PostAuthor varchar(100) NOT NULL,
    PostDate date
  );
`


//#endregion

const server = serve({
  routes: {
    // Serve index.html for all unmatched routes.
    "/*": index,

    "/api/post/create": {
      async GET(req){

        const [post] = await db`
          INSERT INTO posts ${sql({
            // col: 'value'
            PostTitle: 'Pirmas testinis postas',
            PostDescription: 'Sndsandisjn asjdna ianrai rnaskdsnd akiwnejkansdij wnbla sndj wbrkasndj wnroaml sndjwnjasnd ownkla',
            PostAuthor: 'Eimantas Nestronas',
            PostDate: '2025:02:02'

          })}
          RETURNING *
        `;



           return Response.json(post);
      }
    },


    "/api/posts": {
      async GET(req){
        const posts = await db`
          SELECT * FROM posts
        `;




        return Response.json( 
          posts
        );
      }
    },


    "/api/post/:id": {
      async GET(req) {
        const post_id = req.params.id;

        const post = await db`
          SELECT * FROM posts WHERE PostID = ${post_id}
        `;

        return Response.json({
          post
        });
      },
      async PUT(req){
        return Response.json({
          message: "PUT POST",
        });
      },
      async DELETE(req) {
        return Response.json({
          message: "DELETE POST",
        });
      },
    },


    "/api/hello": {
      async GET(req) {
        return Response.json({
          message: "Hello, world!",
          method: "GET",
        });
      },
      async PUT(req) {
        return Response.json({
          message: "Hello, world!",
          method: "PUT",
        });
      },
    },

    "/api/hello/:name": async req => {
      const name = req.params.name;
      return Response.json({
        message: `Hello, ${name}!`,
      });
    },
  },

  development: process.env.NODE_ENV !== "production" && {
    // Enable browser hot reloading in development
    hmr: true,

    // Echo console logs from the browser to the server
    console: true,
  },
});

console.log(`🚀 Server running at ${server.url}`);
