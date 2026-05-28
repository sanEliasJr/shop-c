import { useState } from "react";
import { authService } from "../../services/authService";

export const RegistroPage = () => {

    const [formData, setFormData] = useState({
        email: '',
        password: '',
        confirmPassword: ''
    })

    const [errors, setErrors] = useState({});

    const handleChange = (e) =>{
        const {name, value} = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value
        }));
    }

    const validadeForm = () => {
        const newErros = {};

        if(!formData.email){
            newErros.email = 'O email é obrigatório';
        };

        if(!formData.password){
            newErros.password = 'A senha é obrigatória';
        };

        if(formData.password.length > 6){
            newErros.password = 'A senha deve ter ao menos 6 caracteres'
        };

        if(formData.password !== formData.confirmPassword){
            newErros.confirmPassword = 'As senhas não conferem'
        }

        return newErros;
    }
    
    const handleSubmit = async (e) => {
        e.preventDefault();

        const validationErrors = validadeForm();

        if(Object.keys(validationErrors).length > 0){
            setErrors(validationErrors);
            return;
        };

        try{
            console.log(formData);
            let token = await authService.register(formData)
            console.log(token)
        } catch (err) {
            setErrors({
                api: 'Erro ao realizar registro'
            })
        }

    }
    
    return (
        <div>
            <h1>Registro</h1>
            <form onSubmit={handleSubmit}>
                <input type="email" name="email" placeholder="Email" onChange={handleChange} />
                {errors.email && <span>{errors.email}</span>}
                <input type="password" name="password" placeholder="Senha" onChange={handleChange} />
                {errors.password && <span>{errors.password}</span>}
                <input type="password" name="confirmPassword" placeholder="Confirmar Senha" onChange={handleChange} />
                {errors.confirmPassword && <span>{errors.confirmPassword}</span>}
                <button type="submit">Registrar</button>
                {errors.api && <span>{errors.api}</span>}
            </form>
        </div>
    )
}   