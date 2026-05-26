import { useState } from "react"
import { Link } from "react-router-dom";
import './style.css'
import { authService } from "../../services/authService";

export const LoginPage = () => {

    const [formData, setFormData] = useState({
        email: '',
        password: ''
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
            let token = await authService.login(formData)
            console.log(token)
        } catch (err) {
            setErrors({
                api: 'Erro ao realizae login'
            })
        }

    }
    
    return (
        <div className="container-login">
            <div className="container-title">
                Shop Cart
            </div>
            <div className="container-form-login">
                <form onSubmit={handleSubmit}>
                    <div className="container-form-input">
                        <label htmlFor="lbEmail">Email</label>
                        <input 
                            type="email" 
                            name="email" 
                            id="iptEmail" 
                            placeholder="Digite seu email..."
                            value={ formData.email } 
                            onChange={ handleChange } 
                            />
                        {errors.email && (
                            <p>{errors.email}</p>
                        )}
                    </div>
                    <div className="container-form-input">
                        <label htmlFor="lbPassword">Senha</label>
                        <input 
                            type="password" 
                            name="password" 
                            id="iptPassword" 
                            placeholder="Digite sua senha..."
                            value={ formData.password }
                            onChange={ handleChange }/>
                        {errors.password && (
                            <p>{errors.password}</p>
                        )}
                    </div>
                    <button type="submit">Entrar</button>
                </form>
            </div>
            <div className="container-error">
                {errors.api && <p>{errors.api}</p>}
            </div>
            <div className="container-form-action">
                Não tem uma conta? <Link to='/register'>Cadastre-se</Link>
            </div>
        </div>

    )
}