const User = require("../models/userModel");

async function getAllUsers(req, res) {
  try {
    const users = await User.getAll();
    res.json(users);
  } catch (error) {
    console.error("Erro ao buscar usuários:", error);
    res.status(500).json({ error: "Erro interno do servidor" });
  }
}

async function getUserById(req, res) {
  const { id } = req.params;
  try {
    const user = await User.getById(id);
    if (!user) {
      return res.status(404).json({ error: "Usuário não encontrado" });
    }
    res.json(user);
  } catch (error) {
    console.error("Erro ao buscar usuário:", error);
    res.status(500).json({ error: "Erro interno do servidor" });
  }
}

async function createUser(req, res) {
  const newUser = req.body;
  try {
    const createdUser = await User.create(newUser);
    res.status(201).json(createdUser);
  } catch (error) {
    console.error("Erro ao criar usuário:", error);
    res.status(500).json({ error: "Erro interno do servidor" });
  }
}

async function updateUser(req, res) {
  const { id } = req.params;
  const updatedData = req.body;
  try {
    const updatedUser = await User.update(id, updatedData);
    res.json(updatedUser);
  } catch (error) {
    console.error("Erro ao atualizar usuário:", error);
    res.status(500).json({ error: "Erro interno do servidor" });
  }
}

async function deleteUser(req, res) {
  const { id } = req.params;
  try {
    await User.remove(id);
    res.status(204).send();
  } catch (error) {
    console.error("Erro ao deletar usuário:", error);
    res.status(500).json({ error: "Erro interno do servidor" });
  }
}

module.exports = {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
};
