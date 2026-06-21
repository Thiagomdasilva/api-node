const User = require("../models/User");
const bcrypt = require("bcrypt");

exports.criarUsuario = async (req, res) => {

    try {

        const { nome, email, senha } = req.body;

        const senhaCriptografada = await bcrypt.hash(senha, 10);

        const usuario = await User.create({
            nome,
            email,
            senha: senhaCriptografada
        });

        res.status(201).json({
            id: usuario.id,
            nome: usuario.nome,
            email: usuario.email
        });

    } catch (erro) {

        res.status(500).json({
            erro: erro.message
        });

    }

};

exports.listarUsuarios = async (req, res) => {

    try {

        const usuarios = await User.findAll({
            attributes: {
                exclude: ["senha"]
            }
        });

        res.json(usuarios);

    } catch (erro) {

        res.status(500).json({
            erro: erro.message
        });

    }

};