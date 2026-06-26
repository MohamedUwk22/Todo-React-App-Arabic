 import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import IconButton from '@mui/material/IconButton';
import CheckIcon from '@mui/icons-material/Check';
import ModeEditOutlineOutlinedIcon from '@mui/icons-material/ModeEditOutlineOutlined';
import DeleteIcon from '@mui/icons-material/DeleteOutlineOutlined';
import { useContext ,useState } from 'react';
import { TodosContext } from "../contexts/TodosContext";
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogContentText from '@mui/material/DialogContentText';
import DialogTitle from '@mui/material/DialogTitle';
import TextField from '@mui/material/TextField';


const Todo = ({todo}) => {
const { todos, setTodos } = useContext(TodosContext);  
const [openDeleteDialog, setOpenDeleteDialog] = useState(false);
const [openUpdateDialog, setOpenUpdateDialog] = useState(false);
const [updatedTodo , setUpdatedTodo] = useState({tittle :todo.tittle , details:todo.details})
{/*Handling functions */}
const handleDeleteClick =()=>{
    setOpenDeleteDialog(true);
}
const handleDeleteDialogClose =()=>{
    setOpenDeleteDialog(false);
}
const handleUpdateClick =()=>{
    setOpenUpdateDialog(true);
}
const handleUpdateDialogClose =()=>{
    setOpenUpdateDialog(false);
}
const handleCheckClick = () => {
    const updatedTodos = todos.map((item) => {
      if (item.id === todo.id) {  
        return { ...item, isCompleted: !item.isCompleted };
      }  
      return item;
    });
    setTodos(updatedTodos);
    localStorage.setItem('todos' , JSON.stringify(updatedTodos))
  };
const handleDeleteTodo = ()=>{
    const updatedTodos = todos.filter((item)=>item.id != todo.id)
    setTodos(updatedTodos)
    localStorage.setItem('todos' , JSON.stringify(updatedTodos))
} 
const handleUpdateTodo = ()=>{
    const updatedTodos = todos.map((item)=>{
        if(item.id ==todo.id){
            return {...item , tittle:updatedTodo.tittle , details:updatedTodo.details}
        }
        else{
            return item
        }
    })
    localStorage.setItem('todos' , JSON.stringify(updatedTodos))
    setTodos(updatedTodos)
    setOpenUpdateDialog(false); 
}
 const handleKeyDownDialog = (e) => {
    if (e.key === 'Enter') {
        handleDeleteTodo();
    }
    // "Escape" وليس "Esc"
    else if (e.key === "Escape") {
        handleDeleteDialogClose();  
    }    
};

  const mainColor = todo.isCompleted ? "#ffffff" : "#70c921";
  const bgColor = todo.isCompleted ? "#70c921" : "#ffffff";
  const hoverMainColor = todo.isCompleted ? "#ffffff" : "#5aa31a";
  const hoverBgColor = todo.isCompleted ? "#5aa31a" : "#f5f5f5";
  return (
    <>
    {/* delete Modal  */}
        <Dialog 
            sx={{direction:"rtl"}}
            onKeyDown={handleKeyDownDialog}
            open={openDeleteDialog}
            onClose={handleDeleteDialogClose}
            aria-labelledby="alert-dialog-title"
            aria-describedby="alert-dialog-description"
            role="alertdialog"
        >
            <DialogTitle id="alert-dialog-title">
                هل أنت متأكد من رغبتك فى حذف المهمة ؟
            </DialogTitle>
            <DialogContent>
            <DialogContentText id="alert-dialog-description">
                لا يمكنك التراجع عن الحذف بعد إتمام العملية
            </DialogContentText>
            </DialogContent>
            <DialogActions sx={{display:"flex", justifyContent:"space-around"}}>
            <Button  onClick={handleDeleteDialogClose} autoFocus>
                إغلاق 
            </Button>
            <Button onClick={()=>{handleDeleteTodo()}} sx={{color:"red"}}>نعم قم بالحذف</Button>
            </DialogActions>
        </Dialog>
        {/* ==delete Modal==  */}
        {/* Card Modal  */}
       <Card className='todoCard' sx={{ minWidth: 275 , backgroundColor:"#1565C0", color:"white" ,marginTop:5 }}>
            <CardContent>
                <Grid container spacing={2}>
                    <Grid size={8}>
                        <Typography variant='h5' sx={{textAlign:"right"}}> {todo.tittle} </Typography>
                        <Typography variant='h6' sx={{textAlign:"right", fontWeight:'300'}}> {todo.details} </Typography>
                    </Grid>
                    {/* Action buttons */}
                    <Grid sx={{display:'flex' , alignItems:'center', justifyContent:'space-around' }} size={4}>
                     <IconButton onClick={()=>{handleCheckClick()}}  className='iconButton' aria-label="check" sx={{ color: mainColor,backgroundColor: bgColor,border: "solid 1px #000",transition: "all 0.2s ease-in-out",'&:hover': {backgroundColor: hoverBgColor,color: hoverMainColor,}}}>
                         <CheckIcon />
                     </IconButton>
                      <IconButton onClick={handleUpdateClick} className='iconButton' aria-label="edit" style={{color:"#0f02ff" , backgroundColor:"white" , border:"solid 1px #000"} }>
                         <ModeEditOutlineOutlinedIcon />
                     </IconButton>
                      <IconButton onClick={()=>{handleDeleteClick()}} className='iconButton' aria-label="delete" style={{color:"#ff5252" , backgroundColor:"white" , border:"solid 1px #000"} }>
                         <DeleteIcon />
                     </IconButton>
                    </Grid>
                </Grid>
            </CardContent>
         </Card>
        {/* edit Modal  */}
        <Dialog 
            sx={{direction:"rtl"}}
            // onKeyDown={handleKeyDownDialog}
            open={openUpdateDialog}
            onClose={handleUpdateDialogClose}
            aria-labelledby="alert-dialog-title"
            aria-describedby="alert-dialog-description"
            role="alertdialog"
        >
            <DialogTitle id="alert-dialog-title">
                تعديل المهمة
            </DialogTitle>
            <DialogContent>
              <TextField autoFocus onChange={(e)=>setUpdatedTodo({...updatedTodo ,tittle:e.target.value})} value={updatedTodo.tittle} required margin="dense" id="name" label="عنوان المهمة" fullWidth variant="standard"/>
              <TextField autoFocus onChange={(e)=>setUpdatedTodo({...updatedTodo ,details:e.target.value})} value={updatedTodo.details} required margin="dense" id="name" label="تفاصيل المهمة" fullWidth variant="standard"/>
            </DialogContent>
            <DialogActions sx={{display:"flex", justifyContent:"space-around"}}>
             <Button sx={{color:"red"}} onClick={handleUpdateDialogClose}  autoFocus>
                إغلاق 
             </Button>
             <Button onClick={handleUpdateTodo}> تعديل</Button>
            </DialogActions>
        </Dialog>
        {/* ==edit Modal==  */}
    </>     
  )
}

export default Todo
