import React from 'react'
import styles from '../css/Loading.module.css'
function Loading() {
  return (
   <div className={styles.loaderContainer}>
      <div className={styles.spinner}></div>
    </div>
  )
}

export default Loading