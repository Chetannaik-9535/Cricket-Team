const express = require('express')
const path = require('path')

const {open} = require('sqlite')
const sqlite3 = require('sqlite3')
const app = express()

app.use(express.json())

const dbPath = path.join(__dirname, 'cricketTeam.db')

let db = null

const initializationDBAndServer = async () => {
  try {
    db = await open({
      filename: dbPath,
      driver: sqlite3.Database,
    })
    app.listen(3000, () => {
      console.log('Server is listening at http://localhost:3000/')
    })
  } catch (e) {
    console.log(`Db Error ${e.message}`)
    process.exit(1)
  }
}

initializationDBAndServer()

const players_object = db_object => {
  return {
    playerId: db_object.player_id,
    playerName: db_object.player_name,
    jerseyNumber: db_object.jersey_number,
    role: db_object.role,
  }
}

//API GET method
app.get('/players/', async (request, response) => {
  playersListQuery = `
    SELECT * 
    FROM cricket_team;`

  const playersList = await db.all(playersListQuery)
  response.send(playersList.map(player => players_object(player)))
})

//API
app.post('/players/', async (request, response) => {
  const playersDetaiils = request.body
  const {playerName, jerseyNumber, role} = playersDetaiils

  const addPlayersQuery = ` 
  
    INSERT INTO
      cricket_team(player_name, jersey_number, role) 
        VALUES (
          '${playerName}',
           ${jerseyNumber},
           '${role}'
        );`

  await db.run(addPlayersQuery)
  response.send('Player Added to Team')
})

//API 3 GET method
app.get('/players/:playerId/', async (request, response) => {
  const {playerId} = request.params
  const getPlayersQuery = `
      SELECT * 
      FROM cricket_team
      WHERE player_id = ${playerId};`

  const player = await db.get(getPlayersQuery)
  response.send(players_object(player))
})

//API 4 PUT method
app.put('/players/:playerId/', async (request, response) => {
  const {playerId} = request.params
  const playersDetaiils = request.body
  const {playerName, jerseyNumber, role} = playersDetaiils
  const getPlayersQuery = `
      UPDATE  cricket_team
      SET 
          player_name = '${playerName}',
          jersey_number = '${jerseyNumber}',
          role = '${role}'
      WHERE 
          player_id = ${playerId};`

  await db.run(getPlayersQuery)
  response.send('Player Details Updated')
})

//API 5 DELETE method
app.delete('/players/:playerId/', async (request, response) => {
  const {playerId} = request.params
  const deleteplayer = `
      DELETE 
      FROM 
          cricket_team
      WHERE 
          player_id = ${playerId};`

  await db.run(deleteplayer)
  response.send('Player Removed')
})

module.exports = app

/*
  git config --global user.email naikc8468@gmail.com
    git config --global user.name Chetannaik-9535
     git remote add origin https://github.com/Chetannaik-9535/Cricket-Team.git
*/