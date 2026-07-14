/**
 * @name Globomantics hardcoded credentials
 * @description Detects hardcoded username/password object literals.
 * @kind problem
 * @problem.severity warning
 * @security-severity 7.5
 * @id globomantics/js/hardcoded-credentials
 * @tags security
 *       external/cwe/cwe-798
 */

import javascript

from ObjectExpr obj, Property usernameProp, Property passwordProp
where
  obj.getAProperty() = usernameProp and
  usernameProp.getName() = "username" and
  obj.getAProperty() = passwordProp and
  passwordProp.getName() = "password" and
  passwordProp.getInit() instanceof StringLiteral
select obj, "This object hardcodes a username and password."
