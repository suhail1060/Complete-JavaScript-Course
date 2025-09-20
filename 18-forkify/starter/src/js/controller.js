import { MODAL_CLOSE_SEC } from './config.js';
import 'core-js/stable';
import 'regenerator-runtime/runtime';
import * as model from './model.js';
import recipeView from './views/recipeView.js';
import searchView from './views/searchView.js';
import resultsView from './views/resultsView.js';
import paginationView from './views/paginationView.js';
import bookmarksView from './views/bookmarksView.js';
import addRecipeView from './views/addRecipeView.js';

// NEW API URL (instead of the one shown in the video)
// https://forkify-api.jonas.io

///////////////////////////////////////

// if(module.hot){
//   module.hot.accept();
// }

const controlRecipes=async function(){
  try{
     
    const id=window.location.hash.slice(1);
    

    if(!id) return;

    recipeView.renderSpinner();
    resultsView.update(model.getSearchResultsPage());
    bookmarksView.update(model.state.bookmarks);

    // const res= await fetch('https://forkify-api.jonas.io/api/v2/recipes/664c8f193e7aa067e94e86ba');
    await model.loadRecipe(id);
    
    
    //rendering
    recipeView.render(model.state.recipe);
    // resultsView.render(model.getSearchResultsPage(1));

    
    
  }
  catch(error){
    recipeView.renderError();
  }
};

const controlSearchResults=async function(){
  try{
    resultsView.renderSpinner();

    const query=searchView.getQuery();
    if(!query) return;

    await model.loadSearchResults(query);
    
    // resultsView.render(model.state.search.results);
    resultsView.render(model.getSearchResultsPage(3));
    paginationView.render (model.state.search);

  }
  catch(error){
    console.error(error);
  }
};

const controlPagination=function(goToPage){
  console.log(goToPage);
  resultsView.render(model.getSearchResultsPage(goToPage));
  paginationView.render(model.state.search);
};

const controlServings=function(newServings){
  model.updateServings(newServings);
  recipeView.update(model.state.recipe);
}

const controlAddBookmark=function(){
  if(!model.state.recipe.bookmarked)  model.addBookmark(model.state.recipe);
  else  model.deleteBookmark(model.state.recipe.id);
  recipeView.update(model.state.recipe);

  bookmarksView.render(model.state.bookmarks);
};

const controlBookmarks=function(){
  bookmarksView.render(model.state.bookmarks);
}

const controlAddRecipe=async function(newRecipe){
  try{
    addRecipeView.renderSpinner();
    await model.uploadRecipe(newRecipe);
    console.log(model.state.recipe);
    recipeView.render(model.state.recipe);
    addRecipeView.renderMessage();
    bookmarksView.render(model.state.bookmarks);
    window.history.pushState('null','',`#${model.state.recipe.id}`);
    setTimeout(function(){
      addRecipeView.toggleWindow();
    }, MODAL_CLOSE_SEC*1000);
  }
  catch(error){
    console.error(error);
    addRecipeView.renderError(error.message);
  }
}

const init=function(){
  bookmarksView.addHandlerRender(controlBookmarks);
  recipeView.addHandlerRender(controlRecipes);
  recipeView.addHandlerUpdateServing(controlServings);
  recipeView.addHandlerBookmark(controlAddBookmark);
  searchView.addHandlerSearch(controlSearchResults);
  paginationView.addHandlerClick(controlPagination);
  addRecipeView.addHandlerUpload(controlAddRecipe);
}
init();