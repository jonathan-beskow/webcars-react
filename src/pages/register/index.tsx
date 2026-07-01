import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { Link } from "react-router-dom";
import { z } from 'zod';
import logo from '../../assets/logo.svg';
import { Container } from "../../components/container";
import { Input } from '../../components/input';


const schema = z.object({
  name: z.string().nonempty("O campo nome é obrigatório"),
  email: z.string().email("Insira um email válido").nonempty("O campo email é obrigatório!"),
  password: z.string().min(6, "A senha deve ter pelo menos 6 caracteres").nonempty("O campo senha é obrigatório!")
})

type FormData = z.infer<typeof schema>

export function Register() {


  const { register, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: zodResolver(schema),
    mode: "onChange"
  })

  function onsubmit(data: FormData) {
    console.log(data)
  }

  return (
    <Container>

      <div className="w-full min-h-screen flex justify-center items-center flex-col gap-4">

        <Link to="/">

          <img src={logo} className="w-full" />

        </Link>

        <form
          className="bg-white max-w-lx w-full rounded-lg"
          onSubmit={handleSubmit(onsubmit)}
        >

          <div className="mb-3">
            <Input
              name="name"
              placeholder="Digite seu nome completo..."
              type="text"
              error={errors.name?.message}
              register={register}
            />
          </div>

          <div className="mb-3">
            <Input
              name="email"
              placeholder="Digite seu email..."
              type="email"
              error={errors.email?.message}
              register={register}
            />
          </div>

          <div className="mb-3">
            <Input
              name="password"
              placeholder="Digite sua senha..."
              type="password"
              error={errors.password?.message}
              register={register}
            />
          </div>

          <button type='submit' className='bg-zinc-900 w-full rounded-md text-white h-10 font-medium'>
            Acessar
          </button>

        </form>

        <Link to="/login">
          Já possui uma conta? Faça o login!
        </Link>

      </div>

    </Container>
  )
}
