import {configureStore} from '@reduxjs/toolkit'
import counterReducer from './counterSlice'
import colorReducer from './colorSilce'
import todoSlicer from './todoSlicer'


export const store =configureStore( {
    reducer:{
        counter:counterReducer,
        color:colorReducer,
        todo:todoSlicer
    }
})


