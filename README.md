# Family Medicine Practice: GraphQL API

The back end of an app for running a family medicine practice. It stores doctors, nurses, patients, appointments, examinations and users in a MySQL database, and makes them available through one GraphQL API.

The front end is in a separate repository: [FE_family_medicine_practice_schedule_system](https://github.com/AlexCoja/FE_family_medicine_practice_schedule_system).

![The dashboard that uses this API](https://raw.githubusercontent.com/AlexCoja/FE_family_medicine_practice_schedule_system/main/docs/dashboard.jpg)

## What it does

- **Doctors, nurses and patients**: list, add, update and delete
- **Appointments**: connect a doctor, a nurse and a patient with a date
- **Examinations**: connect a doctor, a patient and a diagnosis
- **Diagnoses**: a list that doctors choose from
- **Users and roles**: superadmin, doctor and nurse, with sign in and password change

## Built with

- [Node.js](https://nodejs.org) and TypeScript, run with [tsx](https://github.com/privatenumber/tsx)
- [Apollo Server](https://www.apollographql.com/docs/apollo-server) 3 and GraphQL
- [Sequelize](https://sequelize.org) 6 with MySQL

## Run it on your computer

You need Node.js 18 or newer, Yarn 1, and MySQL running on port 3306.

1. Get the code and install the packages:

   ```bash
   git clone https://github.com/AlexCoja/BE_family_medicine_practice_schedule_system.git
   cd BE_family_medicine_practice_schedule_system
   yarn install
   ```

2. Create an empty database in MySQL:

   ```sql
   CREATE DATABASE family_medicine;
   ```

3. Create a file named `.env` in the project folder, with your own MySQL user and password:

   ```
   DB_USER=your_mysql_user
   DB_PASS=your_mysql_password
   DB_NAME=family_medicine
   ```

4. Start the API:

   ```bash
   yarn dev
   ```

It runs on `http://localhost:4000` and creates the tables on the first start. Open that address in a browser to try out queries.

### Add the first user

A new database has no roles and no users, so nobody can sign in yet.

1. Add the three roles in MySQL. Keep these exact names, because the front end looks for them:

   ```sql
   USE family_medicine;

   INSERT INTO Uloges (id, naziv, createdAt, updatedAt) VALUES
     (UUID(), 'superadmin', NOW(), NOW()),
     (UUID(), 'doktor', NOW(), NOW()),
     (UUID(), 'sestra', NOW(), NOW());
   ```

2. Get the ID of the `superadmin` role:

   ```graphql
   query {
     listaSvihUloga {
       id
       naziv
     }
   }
   ```

3. Create the user with that ID:

   ```graphql
   mutation {
     kreirajNovogKorisnika(
       ime: "Jane"
       prezime: "Doe"
       email: "jane@example.com"
       lozinka: "choose-a-password"
       UlogeId: "the superadmin role ID"
       akitvan: true
     ) {
       id
     }
   }
   ```

You can now sign in on the front end and add everyone else there.

## Queries and mutations

The names in the API are in Serbian. This is what they mean:

| | List | Create | Update | Delete |
| --- | --- | --- | --- | --- |
| Doctors | `listaSvihDoktora` | `kreirajNoviUnosDoktora` | `azurirajDoktora` | `izbrisiDoktora` |
| Nurses | `listaSvihSestara` | `kreirajNoviUnosSestra` | `azurirajSestraEntitet` | `izbrisiSestraEntitet` |
| Patients | `listaSvihPacijenata` | `kreirajNoviUnosPacijenta` | `azurirajPacijenta` | `izbrisiPacijenta` |
| Appointments | `listaSvihZakazanihPregleda` | `kreirajNoviTermin` | `azurirajTermin` | `izbrisiZakazaniTermin` |
| Examinations | `listaSvihPregleda` | `kreirajNoviPregledEntitet` | `azurirajPregledEntitet` | `izbrisiPregled` |
| Diagnoses | `listaSvihDijagnoza` | `kreirajDijagnozu` | `azurirajDijagnozu` | `izbrisiDijagnozu` |
| Users | `listaSvihKorisnika` | `kreirajNovogKorisnika` | | `izbrisiKorisnika` |
| Roles | `listaSvihUloga` | | | |

Sign in and passwords:

- `prijavaKorisnika`: sign in
- `zahtijevZaPromjenuLozinke`: ask for a password change
- `promjenaLozinke`: change the password

The most common fields:

| Serbian | English |
| --- | --- |
| `ime`, `prezime` | first name, last name |
| `jmbg` | national ID number |
| `datum_rodjenja` | date of birth |
| `broj_telefona` | phone number |
| `datum_zakazivanja` | appointment date |
| `naziv_dijagnoze` | diagnosis name |
| `lozinka` | password |
| `uloga` | role |
| `aktivan` | active |

You can rename the fields in your own queries with GraphQL aliases, as the front end does:

```graphql
query {
  doctors: listaSvihDoktora {
    firstName: ime
    lastName: prezime
  }
}
```

The full schema is in [`src/graphql/typeDefs/schema.graphql`](src/graphql/typeDefs/schema.graphql).

## Project structure

```
index.ts                  Starts the server and creates the tables
src/config/config.js      Database settings, read from .env
src/models/               One Sequelize model per table
src/graphql/typeDefs/     The GraphQL schema
src/graphql/resolvers/    The code behind each query and mutation
```

## Known limitations

- Do not use it with real patient data. The API does not check who is asking, so anyone who can reach it can read and change everything, and passwords are not stored safely enough.
- Filtering appointments by doctor (`Doktor` in `listaSvihZakazanihPregleda`) does not work yet.
- There are no migrations or automated tests.
- Error messages are in Serbian.

## Author

Aleksandar Ličanin · [aleksandarlicanin.com](https://www.aleksandarlicanin.com) · [LinkedIn](https://www.linkedin.com/in/aleksandar-li%C4%8Danin-3aaa21164/)
