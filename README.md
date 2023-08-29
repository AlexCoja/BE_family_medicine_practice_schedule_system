# NOTE:

Before executing any of commands please review are all project requirements regarding versioning on the place. Make sure you already installed and created a database connection called ordinacija_porodicne_medicine. Also create a new schema in mysql with same name as connection.

# Available Scripts:

In the project directory, you can run:

```
yarn dev
```

Runs the migration to DB for all models from models folder.
Please note that swagger documentation is available at: http://localhost:3000/docs/

```
npx sequelize-cli db:migrate
```

Runs the migration to DB for all current seeders from migrtions folder

```
npx sequelize-cli db:migrate:undo
```

Undo latest migration


```
npx sequelize-cli model:generate --name ModelName --attributes atributeName: atributeType
```

Creates new model from terminal

