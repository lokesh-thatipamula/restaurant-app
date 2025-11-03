import './index.css'

const CategoryItem = props => {
  const {categoryDetails, onChangeCategory, selectedCategory} = props
  const menuCategory = categoryDetails.menu_category

  const onClickButton = () => {
    onChangeCategory(menuCategory)
  }

  return (
    <li className="each-category">
      <button
        className={
          menuCategory === selectedCategory
            ? 'button-element color-orange'
            : 'button-element'
        }
        type="button"
        onClick={onClickButton}
      >
        {menuCategory}
      </button>
    </li>
  )
}

export default CategoryItem
