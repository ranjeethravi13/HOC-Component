const Example = (WrappedComponent) =>{
    return function superPower(props){
        //add the logic,..props etc
        return <WrappedComponent {...props}/>
    
    }
}