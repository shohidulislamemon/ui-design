import { ArrowRight } from 'lucide-react';

const RightCard = ({img,tag,id,intro,color}) => {

  return (
    <div className="h-full w-80  shrink-0  rounded-4xl overflow-hidden relative">
        <img className="h-full w-full object-cover" src={img} alt="Working profetional Woman" />

        <div className="absolute top-0 left-0 h-full w-full p-8 flex flex-col justify-between">
            <h2 className='bg-white rounded-full  h-12  w-12  flex justify-center items-center text-xl font-semibold'>{id+1}</h2>
            <div>
                <p className='text-xl leading-relaxed text-white mb-14'>{intro}</p>
                <div className='flex justify-between'>
                    <button style={{backgroundColor:color}} className=' text-white font-medium px-8 py-2 rounded-full text-lg '>{tag}</button>
                    <button style={{backgroundColor:color}}  className=' text-white font-semibold px-4 py-2 rounded-full '> <ArrowRight/></button>
                </div>
            </div>
        </div>
        


    </div>
    

  )
}

export default RightCard