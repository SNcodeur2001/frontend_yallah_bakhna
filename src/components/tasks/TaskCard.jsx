// import React, { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
// import { AlertCircle, Check, Edit2, Trash2, Clock, Eye } from "lucide-react";
// import { useTask } from "../../contexts/TaskContext";
// import { taskService } from "../../services/taskService";
// import TaskForm from "./TaskForm";
// import AttachmentGallery from "../attachements/AttachmentGallery";
// import { useAuth } from "../../contexts/AuthContext";

// const TaskCard = ({ task }) => {
//   const { user } = useAuth(); // utilisateur connecté
//   const isCreator = user?.id === task.userId;
//   const { markAsComplete, deleteTask } = useTask();
//   const [attachments, setAttachments] = useState([]);
//   const [isLoading, setIsLoading] = useState(false);
//   const [showEditForm, setShowEditForm] = useState(false);
//   const [error, setError] = useState(null);
//   const navigate = useNavigate();

//   useEffect(() => {
//     const fetchAttachments = async () => {
//       if (!task.id) return;

//       try {
//         const response = await taskService.getAttachments(task.id);
//         // S'assurer que nous avons un tableau d'attachements
//         const attachmentsData = response.data?.data || response.data || [];
//         setAttachments(Array.isArray(attachmentsData) ? attachmentsData : []);
//       } catch (error) {
//         console.error("Erreur lors du chargement des images:", error);
//         setAttachments([]);
//       }
//     };

//     fetchAttachments();
//   }, [task.id]);

//   const handleMarkComplete = async (e) => {
//     e.stopPropagation();
//     setIsLoading(true);
//     setError(null);
//     try {
//       await markAsComplete(task.id);
//     } catch (error) {
//       setError(
//         error.response?.data?.message || "Erreur lors du marquage comme terminé"
//       );
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   const handleDelete = async (e) => {
//     e.stopPropagation();
//     if (window.confirm("Êtes-vous sûr de vouloir supprimer cette tâche ?")) {
//       setIsLoading(true);
//       setError(null);
//       try {
//         await deleteTask(task.id);
//       } catch (error) {
//         setError(
//           error.response?.data?.message || "Erreur lors de la suppression"
//         );
//       } finally {
//         setIsLoading(false);
//       }
//     }
//   };

//   return (
//     <>
//       <div className="bg-white rounded-lg shadow-sm hover:shadow-md transition-shadow duration-200 border border-gray-200 overflow-hidden h-[320px] flex flex-col">
//         <div className="p-4 flex flex-col flex-1">
//           {/* Affichage des erreurs */}
//           {error && (
//             <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-md flex items-start space-x-2">
//               <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
//               <p className="text-sm text-red-600">{error}</p>
//             </div>
//           )}

//           {/* En-tête avec titre et status */}
//           <div className="flex justify-between items-start mb-3">
//             <h3 className="text-lg font-semibold text-gray-900 break-words flex-1 mr-3 line-clamp-2">
//               {task.libelle}
//             </h3>
//             <span
//               className={`px-2 py-1 rounded-full text-xs font-medium whitespace-nowrap flex-shrink-0 ${
//                 task.status === "TERMINE"
//                   ? "bg-green-100 text-green-800"
//                   : "bg-blue-100 text-blue-800"
//               }`}
//             >
//               {task.status === "TERMINE" ? "Terminé" : "En cours"}
//             </span>
//           </div>

//           {/* Description avec limite de lignes */}
//           <p className="text-gray-600 mb-4 break-words line-clamp-3 flex-1">
//             {task.description}
//           </p>

//           {/* Galerie d'images */}
//           <AttachmentGallery attachments={attachments} />

//           {/* Barre d'actions toujours en bas */}
//           <div className="flex flex-wrap justify-between items-center gap-3 pt-3 border-t border-gray-100 mt-auto">
//             {/* Date et statut */}
//             <div className="flex items-center text-sm text-gray-500 whitespace-nowrap">
//               <Clock className="w-4 h-4 mr-1 flex-shrink-0" />
//               <span>{new Date(task.createdAt).toLocaleDateString()}</span>
//             </div>

//             {/* Boutons d'action */}
//             <div className="flex items-center gap-2 flex-wrap">
//               {task.status !== "TERMINE" && (
//                 <button
//                   onClick={handleMarkComplete}
//                   disabled={isLoading}
//                   className="inline-flex items-center px-2 py-1 bg-green-50 text-green-700 text-sm font-medium rounded-md hover:bg-green-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50"
//                 >
//                   <Check className="w-4 h-4" />
//                   <span className="sr-only">Terminer</span>
//                 </button>
//               )}

//               {/* <button
//                 onClick={(e) => {
//                   e.stopPropagation();
//                   setShowEditForm(true);
//                 }}
//                 disabled={isLoading}
//                 className="inline-flex items-center px-2 py-1 bg-blue-50 text-blue-700 text-sm font-medium rounded-md hover:bg-blue-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
//                 title="Modifier"
//               >
//                 <Edit2 className="w-4 h-4" />
//                 <span className="sr-only">Modifier</span>
//               </button>

//               <button
//                 onClick={handleDelete}
//                 disabled={isLoading}
//                 className="inline-flex items-center px-2 py-1 bg-red-50 text-red-700 text-sm font-medium rounded-md hover:bg-red-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 disabled:opacity-50"
//                 title="Supprimer"
//               >
//                 <Trash2 className="w-4 h-4" />
//                 <span className="sr-only">Supprimer</span>
//               </button> */}

//               {isCreator && (
//                 <>
//                   <button
//                     onClick={(e) => {
//                       e.stopPropagation();
//                       setShowEditForm(true);
//                     }}
//                     disabled={isLoading}
//                     className="inline-flex items-center px-2 py-1 bg-blue-50 text-blue-700 text-sm font-medium rounded-md hover:bg-blue-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50"
//                     title="Modifier"
//                   >
//                     <Edit2 className="w-4 h-4" />
//                     <span className="sr-only">Modifier</span>
//                   </button>

//                   <button
//                     onClick={handleDelete}
//                     disabled={isLoading}
//                     className="inline-flex items-center px-2 py-1 bg-red-50 text-red-700 text-sm font-medium rounded-md hover:bg-red-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 disabled:opacity-50"
//                     title="Supprimer"
//                   >
//                     <Trash2 className="w-4 h-4" />
//                     <span className="sr-only">Supprimer</span>
//                   </button>
//                 </>
//               )}

//               <button
//                 onClick={(e) => {
//                   e.stopPropagation();
//                   navigate(`/tasks/${task.id}`);
//                 }}
//                 className="inline-flex items-center px-2 py-1 bg-gray-50 text-gray-700 text-sm font-medium rounded-md hover:bg-gray-100"
//                 title="Voir les détails"
//               >
//                 <Eye className="w-4 h-4" />
//                 <span className="sr-only">Détails</span>
//               </button>
//             </div>
//           </div>
//         </div>
//       </div>

//       {/* Modal de modification */}
//       {showEditForm && (
//         <TaskForm
//           task={task}
//           onClose={() => setShowEditForm(false)}
//           isEditing={true}
//           onError={(errorMessage) => setError(errorMessage)}
//         />
//       )}
//     </>
//   );
// };

// export default TaskCard;


import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { AlertCircle, Check, Edit2, Trash2, Clock, Eye } from "lucide-react";
import { useTask } from "../../contexts/TaskContext";
import { taskService } from "../../services/taskService";
import TaskForm from "./TaskForm";
import AttachmentGallery from "../attachements/AttachmentGallery";
import { useAuth } from "../../contexts/AuthContext";

const TaskCard = ({ task }) => {
  const { user } = useAuth(); // utilisateur connecté
  const [attachments, setAttachments] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showEditForm, setShowEditForm] = useState(false);
  const [error, setError] = useState(null);
  const [userPermission, setUserPermission] = useState(null);
  const [isLoadingPermissions, setIsLoadingPermissions] = useState(true);
  const [permissionError, setPermissionError] = useState(null);

  const { markAsComplete, deleteTask } = useTask();
  const navigate = useNavigate();

  // Récupérer les pièces jointes
  useEffect(() => {
    const fetchAttachments = async () => {
      if (!task.id) return;

      try {
        const response = await taskService.getAttachments(task.id);
        // S'assurer que nous avons un tableau d'attachements
        const attachmentsData = response.data?.data || response.data || [];
        setAttachments(Array.isArray(attachmentsData) ? attachmentsData : []);
      } catch (error) {
        console.error("Erreur lors du chargement des images:", error);
        setAttachments([]);
      }
    };

    fetchAttachments();
  }, [task.id]);

  // Récupérer la permission de l'utilisateur courant sur cette tâche
  useEffect(() => {
    const fetchUserPermission = async () => {
      setIsLoadingPermissions(true);
      setPermissionError(null);

      try {
        console.log("Récupération des permissions pour la tâche:", task.id, "utilisateur:", user.id);
        const permissions = await taskService.getTaskPermissions(task.id);
        console.log("Permissions reçues:", permissions);

        const permissionObj = permissions.find(p => String(p.userId) === String(user.id));
        const permissionType = permissionObj?.permission?.toUpperCase() || null;

        console.log("Permission trouvée:", permissionType, "pour l'utilisateur:", user.id);
        setUserPermission(permissionType);
      } catch (error) {
        console.error("Erreur lors de la récupération des permissions:", error);
        setPermissionError(error.message);
        // En cas d'erreur, on utilise seulement la logique isCreator
        setUserPermission(null);
      } finally {
        setIsLoadingPermissions(false);
      }
    };

    if (user && task.id) {
      fetchUserPermission();
    } else {
      setIsLoadingPermissions(false);
    }
  }, [user, task.id]);

  // Droits pour afficher les boutons
  const canModify = userPermission === "MODIFY_ONLY" || userPermission === "FULL_ACCESS";
  const canDelete = userPermission === "FULL_ACCESS";

  const isCreator = user?.id === task.userId;

  const handleMarkComplete = async (e) => {
    e.stopPropagation();
    setIsLoading(true);
    setError(null);
    try {
      await markAsComplete(task.id);
    } catch (error) {
      setError(
        error.response?.data?.message || "Erreur lors du marquage comme terminé"
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleDelete = async (e) => {
    e.stopPropagation();
    if (window.confirm("Êtes-vous sûr de vouloir supprimer cette tâche ?")) {
      setIsLoading(true);
      setError(null);
      try {
        await deleteTask(task.id);
      } catch (error) {
        setError(
          error.response?.data?.message || "Erreur lors de la suppression"
        );
      } finally {
        setIsLoading(false);
      }
    }
  };

  return (
    <>
      <div className="task-card">
        <div className="task-card-inner">
          {error && (
            <div className="error-message">
              <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0 mt-0.5" />
              <p className="text-xs text-red-600">{error}</p>
            </div>
          )}

          <div className="task-header">
            <h3 className="task-title">
              {task.libelle}
            </h3>
            <span
              className={`task-status ${
                task.status === "TERMINE"
                  ? "task-status-completed"
                  : "task-status-pending"
              }`}
            >
              {task.status === "TERMINE" ? "Terminé" : "En cours"}
            </span>
          </div>

          <p className="task-description">
            {task.description}
          </p>

          <AttachmentGallery attachments={attachments} />

          <div className="task-actions">
            <div className="task-date">
              <Clock className="w-4 h-4 mr-1 flex-shrink-0" />
              <span>
                {task.createdAt && !isNaN(new Date(task.createdAt).getTime())
                  ? new Date(task.createdAt).toLocaleDateString()
                  : ''
                }
              </span>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              {task.status !== "TERMINE" && (
                <button
                  onClick={handleMarkComplete}
                  disabled={isLoading}
                  className="btn-complete"
                >
                  <Check className="w-4 h-4" />
                  <span className="sr-only">Terminer</span>
                </button>
              )}

              {/* Boutons affichés seulement quand les permissions sont chargées */}
              {isCreator && !isLoadingPermissions && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowEditForm(true);
                  }}
                  disabled={isLoading}
                  className="btn-edit"
                  title="Modifier"
                >
                  <Edit2 className="w-4 h-4" />
                  <span className="sr-only">Modifier</span>
                </button>
              )}

              {canModify && !isLoadingPermissions && !isCreator && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowEditForm(true);
                  }}
                  disabled={isLoading}
                  className="btn-edit"
                  title="Modifier (permissions)"
                >
                  <Edit2 className="w-4 h-4" />
                  <span className="sr-only">Modifier</span>
                </button>
              )}

              {(isCreator || canDelete) && !isLoadingPermissions && (
                <button
                  onClick={handleDelete}
                  disabled={isLoading}
                  className="btn-delete"
                  title="Supprimer"
                >
                  <Trash2 className="w-4 h-4" />
                  <span className="sr-only">Supprimer</span>
                </button>
              )}

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  navigate(`/tasks/${task.id}`);
                }}
                className="btn-view"
                title="Voir les détails"
              >
                <Eye className="w-4 h-4" />
                <span className="sr-only">Détails</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {showEditForm && (
        <TaskForm
          task={task}
          onClose={() => setShowEditForm(false)}
          isEditing={true}
          onError={(errorMessage) => setError(errorMessage)}
        />
      )}
    </>
  );
};

export default TaskCard;
