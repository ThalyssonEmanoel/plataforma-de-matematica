import { z } from 'zod'

class ArquivosSchema{
    static idSchema = z.object({
        id: z.coerce.number().int(),
    })

    static idAulaSchema = z.object({
        aula_id: z.coerce.number().int(),
    })
}

export default ArquivosSchema