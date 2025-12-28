const debounce=(fn,wait)=>{
    let timer=null
    return function(){
        const args=arguments;
        const context=this;

        if(timer){
            clearTimeout(timer);
            timer=null
        }
        timer=setTimeout(()=>{
            fn.apply(context, args);
        },wait)
    }

}

const throttle=(fn,delay)=>{
    let preTime=Date.now()

    return function(){
        const context=this;
        const args=arguments;
        const now=Date.now()
        if(now-preTime>=delay){
            fn.apply(context,args)
        }
    }
}