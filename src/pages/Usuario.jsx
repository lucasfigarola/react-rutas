import React from 'react'
import { useParams, useSearchParams } from 'react-router-dom'

export default function Usuario() {
    const { id } = useParams()
    const [searchParams] = useSearchParams()
    const rol = searchParams.get('rol')
    const page = searchParams.get('page')
    return (
        <div>
            <h2>
                { id ? `Usuario con id: ${id}` : `Usuario` }
            </h2>
            <p>
                { rol ? `Usuario con rol: ${rol}` : `` }
            </p>
            <p>
                { page ? `El número de página es: ${page}` : "" }
            </p>
        </div>
    )
}
