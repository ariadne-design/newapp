let newArr=[1,2,3,1]
let max = newArr[0];
for(let i=0;i<=newArr.length;i++){
    if(newArr[i]>max){
        max=newArr[0]
    }
}

let maxNum=Math.max([...newArr])


const debounce=(fn,wait)=>{
    
     let time=null;
    return function(){
        const args=arguments;
        const context=this;
        if(time){
            clearTimeout(time);
            time=null;
        }
        time=setTimeout(()=>{
            fn.apply(context,args)
        },wait)
    }

}


const throttle=(fn,delay)=>{

    let prevTime=0
    return function(){
        const args=arguments;
        const context=this;
        let now=Date.now()
        if(now-prevTime>=delay){
            fn.apply(context,args)
            prevTime=now
        }
    }

}

//数组 两数之和target
let newArr2=[1,3,4,7,9] 
let targetNum=5
let hash = {};
//{1:0,3:1}
for(let i=0;i<newArr2.length;i++){
    if(hash[targetNum-newArr2[i]]!==undefined){
        return [i,hash[targetNum-newArr2[i]]]
    }else{
        hash[newArr2[i]]=i
    }

}


