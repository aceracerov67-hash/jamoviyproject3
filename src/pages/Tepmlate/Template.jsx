import React from 'react'
import TemplateHeader from './Template-Header/TemplateHeader'
import Templateimg from './Template-IMG/Templateimg'
import TemplateMain from './Template-Main/Templatemain'
import TemplateAuthor from './Template-Authot/TemplateAuthor'
import Templatefooter from './Template-prefooter/Templatefooter'

const Template = () => {
  return (
    <>
      <TemplateHeader />
      <Templateimg />
      <TemplateMain />
      <TemplateAuthor />
      <Templatefooter />
    </>
  )
}

export default Template