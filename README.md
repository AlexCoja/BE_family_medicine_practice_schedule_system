# Available Scripts:

In the project directory, you can run:

```
yarn dev
```

Runs the migration to DB for all models from models folder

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

