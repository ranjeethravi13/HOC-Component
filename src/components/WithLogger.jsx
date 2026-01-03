const withLogger =(WrapperComponent) => {
    return function Logger(props){
        console.log("${WrapperComponent.name}",props);
        return <WrapperComponent {...props}/>
    }
}

export default withLogger;