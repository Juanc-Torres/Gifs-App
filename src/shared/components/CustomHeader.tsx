interface Props {

  tittle: string;
  descripcion?: string;

}
export const CustomHeader = ({ tittle, descripcion}: Props) => {
  return (
    
    //  header
     <div className='content-center'>
      <h1>  {tittle}</h1>
      <p>{descripcion}</p>
     </div>
    
  )
}
