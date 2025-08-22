import React, { useRef } from 'react';
import '../CssFolders/Movies.css'
import Cards from './Cards'

const  Movies=()=> {
    return (
        <div>
            <table className='Table'> 
               <tr className='TableRow'>
                    <th>New Arravels</th>
                </tr>
            
                <tr className='TableRow'>
                    <td className='tableDocument'>
                        <Cards />
                    </td>
                    <td className='tableDocument'>
                        <Cards />
                    </td>
                    <td className='tableDocument'>
                        <Cards />
                    </td>
                    <td className='tableDocument'>
                        <Cards />
                    </td>
                    <td className='tableDocument'>
                        <Cards />
                    </td>
                    <td className='tableDocument'>
                        <Cards />
                    </td>
                </tr>
                    <tr className='TableRow'>
                    <th>Continue Watching</th>
                </tr>
                <tr className='TableRow'>
                    <td className='tableDocument'>
                        <Cards />
                    </td>
                    <td className='tableDocument'>
                        <Cards />
                    </td>
                    <td className='tableDocument'>
                        <Cards />
                    </td>
                    <td className='tableDocument'>
                        <Cards />
                    </td>
                    <td className='tableDocument'>
                        <Cards />
                    </td>
                    <td className='tableDocument'>
                        <Cards />
                    </td>
                </tr>
                    <tr className='TableRow'>
                    <th> Regional</th>
                </tr>
                <tr className='TableRow'>
                    <td className='tableDocument'>
                        <Cards />
                    </td>
                    <td className='tableDocument'>
                        <Cards />
                    </td>
                    <td className='tableDocument'>
                        <Cards />
                    </td>
                    <td className='tableDocument'>
                        <Cards />
                    </td>
                    <td className='tableDocument'>
                        <Cards />
                    </td>
                    <td className='tableDocument'>
                        <Cards />
                    </td>
                </tr>
                    <tr className='TableRow'>
                    <th>Most Awarded</th>
                </tr>
                <tr className='TableRow'>
                    <td className='tableDocument'>
                        <Cards />
                    </td>
                    <td className='tableDocument'>
                        <Cards />
                    </td>
                    <td className='tableDocument'>
                        <Cards />
                    </td>
                    <td className='tableDocument'>
                        <Cards />
                    </td>
                    <td className='tableDocument'>
                        <Cards />
                    </td>
                    <td className='tableDocument'>
                        <Cards />
                    </td>
                </tr>
            
            </table>

            
            <table className='Table'>
            </table>
        
        </div>
    )
}

export default Movies