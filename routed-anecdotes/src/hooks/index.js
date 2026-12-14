import { useEffect, useState } from "react"
import anecdoteService from "../services/anecdotes"

export const useField = (type) => {
  const [value, setValue] = useState("")

  const onChange = (event) => {
    setValue(event.target.value)
  }

  const reset = () => {
    setValue("")
  }

  return {
    type,
    value,
    onChange,
    reset,
  }
}

export const useAnecdotes = () => {
  const [anecdotes, setAnecdotes] = useState([])
  const [error, setError] = useState(null)

  useEffect(() => {
    let active = true

    anecdoteService
      .getAll()
      .then((savedAnecdotes) => {
        if (active) {
          setAnecdotes(savedAnecdotes)
        }
      })
      .catch((requestError) => {
        if (active) {
          setError(requestError.message)
        }
      })

    return () => {
      active = false
    }
  }, [])

  const addAnecdote = async (anecdote) => {
    setError(null)

    try {
      const savedAnecdote = await anecdoteService.createNew(anecdote)
      setAnecdotes((currentAnecdotes) =>
        currentAnecdotes.concat(savedAnecdote),
      )
      return savedAnecdote
    } catch (requestError) {
      setError(requestError.message)
      throw requestError
    }
  }

  const deleteAnecdote = async (id) => {
    setError(null)

    try {
      await anecdoteService.remove(id)
      setAnecdotes((currentAnecdotes) =>
        currentAnecdotes.filter((anecdote) => anecdote.id !== id),
      )
    } catch (requestError) {
      setError(requestError.message)
      throw requestError
    }
  }

  return { anecdotes, addAnecdote, deleteAnecdote, error }
}
