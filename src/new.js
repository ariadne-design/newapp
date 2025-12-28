// const _new=(fn,...agrs)=>{
//     if(!(typeof fn==='function'&&fn.prototype)){
//         return
//     }
//     const obj=Object.create(fn.prototype)
//     const result = fn.apply(obj, agrs);

//     return typeof result==='object'?result:obj

// }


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
            fn.apply(context,args)

        },wait)

    }

}


const _new=(Constructor,...args)=>{
    if(!(typeof Constructor==='function'&&Constructor.prototype)){
        return
    }
    const obj=Object.create(Constructor.prototype)
    const result=Constructor.apply(obj,args)

    return typeof result==='object'?result:obj
}

Function.prototype._mycall=function(context,...args){
    context=Object(context)||window
    context.fn=this
    const result=context.fn(...args)
    delete context.fn
    return result

}

Function.prototype._myapply=function(context,args=[]){
    context=Object(context)||window;
    context.fn=this;
    const result= context.fn(args)
    delete context.fn
    return result
}

//不考虑new的情况
Function.prototype.mybind=function(context,...bindArgs){
    const fn=this;

    return function(...callArgs){
        return fn.apply(context, [...callArgs, ...bindArgs]);
    }

}

Function.prototype.mycall2=function(context,...args){
    context=Object(context)||window
    context.fn=this;
    const result=context.fn(...args)
    delete context.fn
    return result
}



Function.prototype.myapply2=function(context,args=[]){
    context=Object(context)||window
    context.fn=this
    const result=context.fn(args)
    delete context.fn
    return result
}


Function.prototype.mybind2=function(context,...bindArgs){
    const fn=this

    function boundFn(...callArgs){
        const isNew=this instanceof boundFn
        const thisArgs=isNew?this:context
        const result=fn.call(thisArgs,...callArgs,...bindArgs)

        return result
    }
    boundFn.prototype=Object.create(fn.prototype)

    return boundFn
}

Promise._all=async function(promises){
  let results=[...Array.length(promises)]

  const doForeach=async function(){
     for(let i=0;i<promises.length;i++){
        let p=promises[i];
        let result;
        if(p instanceof Promise){
            try{
                result= await p
            }catch(error){
                result=[error]
            }
        }else{
            result=p
        }

        results[i]=result
     }
  }

  await doForeach()

  return  Promise.resolve(results)
}


const _new2=function(Constructor,...args){
    if(!(typeof Constructor==='function'&&Constructor.prototype)) return
    const obj=Object.create(Constructor.prototype);
    const result=obj.apply(Constructor,args)

    return typeof result==='object'?result:obj
}