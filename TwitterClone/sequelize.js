require('dotenv').config()
import { Sequelize } from "sequelize";

const sequelize = new Sequelize("twitter-clone", "avnadmin", process.env.DB_PASSWORD, {
  host: "mysql-tpsi-dwbe-8745-davidwfj-b244.i.aivencloud.com",
  port: 16284,
  dialect: "mysql",

  dialectOptions: {
    ssl: {
        required:true
    }
  },

  logging: false,
});

try {
  await sequelize.authenticate();
  console.log("Connected to MySQL via Sequelize over SSL");
} catch (err) {
  console.error("Unable to connect:", err);
}

sequelize.sync({ force: true })
    .then(() => {
        console.log("Tables Created!");
        User.bulkCreate([
            { email: "dada@gmail.com", password: "test"},
            { email: "daa@gmail.com", password: "werr"},
            { email: "fada@gmail.com", password: "tetrtrtst"},
            { email: "lada@gmail.com", password: "tetryryst"},
           
        ]).then(() => {
                return User.findAll();
            })
            .then((users) => {
                console.log(users);
            });
    });